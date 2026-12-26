import React, { useState, useMemo } from 'react';
import {
  GraduationCap,
  Plus,
  Check,
  ExternalLink,
  Trash2,
  ArrowLeft,
  ClipboardPaste,
  BookOpen,
  CalendarCheck,
  Clock,
  Search,
} from 'lucide-react';
import {
  MEGASTUDY_SUBJECTS,
  parseMegastudyLecturePaste,
} from '../data/megastudy.js';

export default function MegastudyPanel({
  activeDateKey,
  megastudyState,
  onUpdateMegastudy,
}) {
  const teachers = megastudyState?.teachers || [];
  const progressMap = megastudyState?.progress || {};

  const [subjectFilter, setSubjectFilter] = useState('수학');
  const [teacherSearch, setTeacherSearch] = useState('');
  const [selectedTeacherId, setSelectedTeacherId] = useState(() =>
    teachers.find((t) => t.id === 'woojinmath')?.id || teachers[0]?.id || null
  );
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [lectureFilter, setLectureFilter] = useState('all'); // 'all' | 'today' | 'remaining'

  // Forms
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [newTeacherName, setNewTeacherName] = useState('');
  const [newTeacherSubject, setNewTeacherSubject] = useState('국어');
  const [newTeacherUrl, setNewTeacherUrl] = useState('');

  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseStep, setNewCourseStep] = useState('개념');
  const [newCourseCount, setNewCourseCount] = useState('20');
  const [newCoursePaste, setNewCoursePaste] = useState('');

  const [showImportLectures, setShowImportLectures] = useState(false);
  const [importPasteText, setImportPasteText] = useState('');
  const [importCount, setImportCount] = useState('20');

  const filteredTeachers = useMemo(() => {
    const q = teacherSearch.trim().toLowerCase();
    return teachers.filter((t) => {
      if (subjectFilter !== '전체' && t.subject !== subjectFilter) return false;
      if (q) {
        return (
          (t.name || '').toLowerCase().includes(q) ||
          (t.tagline || '').toLowerCase().includes(q) ||
          (t.group || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [teachers, subjectFilter, teacherSearch]);

  const selectedTeacher = useMemo(
    () => teachers.find((t) => t.id === selectedTeacherId) || filteredTeachers[0] || teachers[0] || null,
    [teachers, filteredTeachers, selectedTeacherId]
  );

  const selectedCourse = useMemo(() => {
    if (!selectedTeacher || !selectedCourseId) return null;
    return (selectedTeacher.courses || []).find((c) => c.id === selectedCourseId) || null;
  }, [selectedTeacher, selectedCourseId]);

  const getCourseStats = (course) => {
    const p = progressMap[course.id] || { completed: {}, watchedDates: {} };
    const lectures = course.lectures || [];
    const total = lectures.length;
    let doneCount = 0;
    let todayCount = 0;
    let lastDoneLabel = '';
    lectures.forEach((lec, idx) => {
      const k = String(lec.no ?? idx);
      if (p.completed?.[k]) {
        doneCount += 1;
        lastDoneLabel = lec.label || `${lec.no}강`;
      }
      if (p.watchedDates?.[k] === activeDateKey) {
        todayCount += 1;
      }
    });
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    return { total, doneCount, todayCount, pct, lastDoneLabel };
  };

  // All lectures watched today across all teachers & courses
  const todayWatchedList = useMemo(() => {
    const items = [];
    teachers.forEach((t) => {
      (t.courses || []).forEach((c) => {
        const p = progressMap[c.id];
        if (!p?.watchedDates) return;
        (c.lectures || []).forEach((lec, idx) => {
          const k = String(lec.no ?? idx);
          if (p.watchedDates[k] === activeDateKey) {
            items.push({
              teacherName: t.name,
              courseTitle: c.title,
              lectureLabel: lec.label || `${lec.no}강`,
              lectureTitle: lec.title,
              courseId: c.id,
              teacherId: t.id,
            });
          }
        });
      });
    });
    return items;
  }, [teachers, progressMap, activeDateKey]);

  const toggleLectureComplete = (courseId, lectureKey) => {
    onUpdateMegastudy((prev) => {
      const cur = prev.progress?.[courseId] || { completed: {}, watchedDates: {} };
      const nextCompleted = { ...(cur.completed || {}) };
      const nextWatched = { ...(cur.watchedDates || {}) };
      if (nextCompleted[lectureKey]) {
        delete nextCompleted[lectureKey];
        if (nextWatched[lectureKey] === activeDateKey) delete nextWatched[lectureKey];
      } else {
        nextCompleted[lectureKey] = true;
      }
      return {
        ...prev,
        progress: {
          ...(prev.progress || {}),
          [courseId]: { completed: nextCompleted, watchedDates: nextWatched },
        },
      };
    });
  };

  const toggleLectureToday = (courseId, lectureKey) => {
    onUpdateMegastudy((prev) => {
      const cur = prev.progress?.[courseId] || { completed: {}, watchedDates: {} };
      const nextCompleted = { ...(cur.completed || {}) };
      const nextWatched = { ...(cur.watchedDates || {}) };
      if (nextWatched[lectureKey] === activeDateKey) {
        delete nextWatched[lectureKey];
      } else {
        nextWatched[lectureKey] = activeDateKey;
        nextCompleted[lectureKey] = true;
      }
      return {
        ...prev,
        progress: {
          ...(prev.progress || {}),
          [courseId]: { completed: nextCompleted, watchedDates: nextWatched },
        },
      };
    });
  };

  const handleAddTeacher = (e) => {
    e.preventDefault();
    const name = newTeacherName.trim();
    if (!name) return;
    const id = `t_${Date.now()}`;
    const newT = {
      id,
      name,
      subject: newTeacherSubject,
      tagline: '직접 추가한 선생님',
      url: newTeacherUrl.trim() || '',
      courses: [],
    };
    onUpdateMegastudy((prev) => ({
      ...prev,
      teachers: [...(prev.teachers || []), newT],
    }));
    setSelectedTeacherId(id);
    setSelectedCourseId(null);
    setNewTeacherName('');
    setNewTeacherUrl('');
    setShowAddTeacher(false);
  };

  const handleDeleteTeacher = (teacherId) => {
    if (teachers.length <= 1) return;
    if (!window.confirm('이 선생님과 추가한 강좌 목록을 삭제할까요?')) return;
    onUpdateMegastudy((prev) => ({
      ...prev,
      teachers: (prev.teachers || []).filter((t) => t.id !== teacherId),
    }));
    if (selectedTeacherId === teacherId) {
      setSelectedTeacherId(null);
      setSelectedCourseId(null);
    }
  };

  const buildLecturesFromInputs = (pasteText, countVal) => {
    if (pasteText.trim()) {
      const parsed = parseMegastudyLecturePaste(pasteText);
      if (parsed.length > 0) return parsed;
    }
    const n = Math.max(1, Math.min(200, parseInt(countVal, 10) || 10));
    return Array.from({ length: n }, (_, i) => ({
      no: i + 1,
      label: `${i + 1}강`,
      title: `${i + 1}강`,
      page: '',
      duration: '',
    }));
  };

  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!selectedTeacher || !newCourseTitle.trim()) return;
    const lectures = buildLecturesFromInputs(newCoursePaste, newCourseCount);
    const courseId = `c_${Date.now()}`;
    const newCourse = {
      id: courseId,
      step: newCourseStep.trim() || '강좌',
      title: newCourseTitle.trim(),
      url: '',
      lectures,
    };
    onUpdateMegastudy((prev) => ({
      ...prev,
      teachers: (prev.teachers || []).map((t) =>
        t.id === selectedTeacher.id
          ? { ...t, courses: [newCourse, ...(t.courses || [])] }
          : t
      ),
    }));
    setNewCourseTitle('');
    setNewCoursePaste('');
    setShowAddCourse(false);
    setSelectedCourseId(courseId);
  };

  const handlePopulateCourseLectures = (e) => {
    e.preventDefault();
    if (!selectedTeacher || !selectedCourse) return;
    const lectures = buildLecturesFromInputs(importPasteText, importCount);
    onUpdateMegastudy((prev) => ({
      ...prev,
      teachers: (prev.teachers || []).map((t) =>
        t.id === selectedTeacher.id
          ? {
              ...t,
              courses: (t.courses || []).map((c) =>
                c.id === selectedCourse.id ? { ...c, lectures } : c
              ),
            }
          : t
      ),
    }));
    setImportPasteText('');
    setShowImportLectures(false);
  };

  const handleDeleteCourse = (courseId) => {
    if (!selectedTeacher) return;
    if (!window.confirm('이 강좌를 커리큘럼에서 삭제할까요?')) return;
    onUpdateMegastudy((prev) => ({
      ...prev,
      teachers: (prev.teachers || []).map((t) =>
        t.id === selectedTeacher.id
          ? { ...t, courses: (t.courses || []).filter((c) => c.id !== courseId) }
          : t
      ),
    }));
    if (selectedCourseId === courseId) setSelectedCourseId(null);
  };

  // ---------- Course Detail View (1강 ~ N강) ----------
  if (selectedTeacher && selectedCourse) {
    const p = progressMap[selectedCourse.id] || { completed: {}, watchedDates: {} };
    const st = getCourseStats(selectedCourse);
    const lectures = selectedCourse.lectures || [];
    const filteredLectures = lectures.filter((lec, idx) => {
      const k = String(lec.no ?? idx);
      if (lectureFilter === 'today') return p.watchedDates?.[k] === activeDateKey;
      if (lectureFilter === 'remaining') return !p.completed?.[k];
      return true;
    });

    return (
      <section className="card mega-container" aria-label="메가스터디 강좌 목차">
        <div className="mega-detail-header">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setSelectedCourseId(null);
              setShowImportLectures(false);
            }}
          >
            <ArrowLeft size={15} />
            {selectedTeacher.name} 커리큘럼
          </button>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {selectedCourse.url && (
              <a
                href={selectedCourse.url}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <ExternalLink size={13} />
                메가스터디 원문
              </a>
            )}
            <button
              type="button"
              className="tool-pill"
              onClick={() => setShowImportLectures((v) => !v)}
            >
              <ClipboardPaste size={13} />
              목차 수정/붙여넣기
            </button>
          </div>
        </div>

        <div className="mega-course-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="quote-no">{selectedCourse.step}</span>
            <span className="section-sub">{selectedTeacher.subject} · {selectedTeacher.name} 선생님</span>
          </div>
          <h2 style={{ margin: '6px 0 10px', fontSize: 19, fontWeight: 800 }}>
            {selectedCourse.title}
          </h2>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${st.pct}%` }} />
          </div>
          <div className="progress-meta" style={{ marginTop: 6 }}>
            <span>
              누적 진행률 <strong>{st.doneCount} / {st.total}강 ({st.pct}%)</strong>
              {st.lastDoneLabel ? ` · 마지막 완료: ${st.lastDoneLabel}` : ''}
            </span>
            <span>
              오늘 들은 강의 <strong>{st.todayCount}강</strong>
            </span>
          </div>
        </div>

        {showImportLectures && (
          <form onSubmit={handlePopulateCourseLectures} className="mega-inline-form">
            <div className="alert-box info" style={{ marginBottom: 8 }}>
              메가스터디 사이트의 <strong>강의목차 표를 복사해서 그대로 붙여넣으면</strong> 강의명·교재 쪽수·시간까지 자동으로 1강~N강 목록으로 만들어집니다! (비워두면 아래 숫자만큼 `1강~N강`으로 생성)
            </div>
            <textarea
              className="memo-input"
              rows={5}
              value={importPasteText}
              onChange={(e) => setImportPasteText(e.target.value)}
              placeholder={`예:\nOT\t-\t08:47\nTheme 1. 다항식의 덧셈과 뺄셈\tp6~\t20:53`}
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <label className="section-sub" style={{ fontWeight: 700 }}>또는 총 강의 수:</label>
              <input
                type="number"
                min="1"
                max="200"
                className="text-input"
                style={{ width: 90, flex: 'none' }}
                value={importCount}
                onChange={(e) => setImportCount(e.target.value)}
              />
              <button type="submit" className="btn-primary">목차 적용하기</button>
              <button type="button" className="btn-secondary" onClick={() => setShowImportLectures(false)}>취소</button>
            </div>
          </form>
        )}

        {lectures.length === 0 ? (
          <div className="empty-hint" style={{ padding: 28 }}>
            아직 이 강좌의 세부 목차가 등록되지 않았습니다.
            <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button type="button" className="btn-primary" onClick={() => setShowImportLectures(true)}>
                <ClipboardPaste size={14} />
                메가스터디 목차 붙여넣기 / 강의 수 설정
              </button>
              {selectedCourse.url && (
                <a
                  href={selectedCourse.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                  style={{ textDecoration: 'none' }}
                >
                  <ExternalLink size={14} />
                  메가스터디에서 목차 열기
                </a>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="tool-pills" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`tool-pill ${lectureFilter === 'all' ? 'active' : ''}`}
                onClick={() => setLectureFilter('all')}
              >
                전체 ({st.total})
              </button>
              <button
                type="button"
                className={`tool-pill ${lectureFilter === 'today' ? 'active' : ''}`}
                onClick={() => setLectureFilter('today')}
              >
                오늘 들음 ({st.todayCount})
              </button>
              <button
                type="button"
                className={`tool-pill ${lectureFilter === 'remaining' ? 'active' : ''}`}
                onClick={() => setLectureFilter('remaining')}
              >
                미수강 ({st.total - st.doneCount})
              </button>
            </div>

            <div className="mega-lecture-list">
              {filteredLectures.map((lec, idx) => {
                const k = String(lec.no ?? idx);
                const isDone = Boolean(p.completed?.[k]);
                const isToday = p.watchedDates?.[k] === activeDateKey;
                const watchedDate = p.watchedDates?.[k];
                return (
                  <div key={k} className={`mega-lecture-row ${isDone ? 'done' : ''} ${isToday ? 'today' : ''}`}>
                    <button
                      type="button"
                      className={`todo-check ${isDone ? 'done' : ''}`}
                      onClick={() => toggleLectureComplete(selectedCourse.id, k)}
                      aria-label={`${lec.label} 완료 체크`}
                    >
                      {isDone && <Check size={13} strokeWidth={3} />}
                    </button>

                    <div className="mega-lecture-main">
                      <div className="mega-lecture-title-line">
                        <span className="mega-lec-no">{lec.label}</span>
                        <span className={`mega-lec-title ${isDone ? 'done' : ''}`}>{lec.title}</span>
                      </div>
                      {(lec.page || lec.duration || (watchedDate && watchedDate !== activeDateKey)) && (
                        <div className="mega-lec-meta">
                          {lec.page && lec.page !== '-' && <span>교재 {lec.page}</span>}
                          {lec.duration && <span><Clock size={10} /> {lec.duration}</span>}
                          {watchedDate && watchedDate !== activeDateKey && <span>수강일 {watchedDate}</span>}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      className={`mega-today-btn ${isToday ? 'active' : ''}`}
                      onClick={() => toggleLectureToday(selectedCourse.id, k)}
                    >
                      {isToday ? '오늘 들음 ✓' : '오늘 체크'}
                    </button>
                  </div>
                );
              })}
              {filteredLectures.length === 0 && (
                <div className="empty-hint">해당 조건에 맞는 강의가 없습니다.</div>
              )}
            </div>
          </>
        )}
      </section>
    );
  }

  // ---------- Main Teacher & Curriculum View ----------
  return (
    <div className="mega-container">
      {/* Today Watched Summary */}
      <section className="card" style={{ marginBottom: 16 }}>
        <div className="card-header" style={{ marginBottom: todayWatchedList.length ? 10 : 0 }}>
          <div className="card-title-group">
            <CalendarCheck size={16} style={{ color: 'var(--accent-text)' }} />
            <span className="section-label">오늘 들은 인강 ({activeDateKey})</span>
          </div>
          <span className="section-sub tabular" style={{ fontWeight: 800, color: 'var(--accent-text)' }}>
            총 {todayWatchedList.length}강
          </span>
        </div>
        {todayWatchedList.length > 0 ? (
          <div className="mega-today-summary">
            {todayWatchedList.map((item, idx) => (
              <button
                key={`${item.courseId}-${idx}`}
                type="button"
                className="tool-pill active"
                onClick={() => {
                  setSelectedTeacherId(item.teacherId);
                  setSelectedCourseId(item.courseId);
                }}
              >
                {item.teacherName} · {item.lectureLabel} {item.lectureTitle.slice(0, 18)}
              </button>
            ))}
          </div>
        ) : (
          <p className="section-sub" style={{ margin: 0 }}>
            아래 강좌를 열고 <strong>오늘 체크</strong> 버튼을 누르면 오늘 들은 강의가 여기에 자동으로 모입니다.
          </p>
        )}
      </section>

      {/* Teachers Bar */}
      <section className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <div className="card-title-group">
            <GraduationCap size={17} style={{ color: 'var(--accent-text)' }} />
            <span className="section-label">메가스터디 선생님</span>
          </div>
          <button
            type="button"
            className="btn-primary"
            style={{ padding: '7px 13px', fontSize: 12 }}
            onClick={() => setShowAddTeacher((v) => !v)}
          >
            <Plus size={14} />
            선생님 추가
          </button>
        </div>

        <div className="mega-filter-bar">
          <div className="tool-pills" style={{ flexWrap: 'wrap' }}>
            {['전체', ...MEGASTUDY_SUBJECTS.filter((s) => s !== '기타')].map((subj) => {
              const cnt = subj === '전체' ? teachers.length : teachers.filter((t) => t.subject === subj).length;
              return (
                <button
                  key={subj}
                  type="button"
                  className={`tool-pill ${subjectFilter === subj ? 'active' : ''}`}
                  onClick={() => setSubjectFilter(subj)}
                >
                  {subj} ({cnt})
                </button>
              );
            })}
          </div>
          <div className="ranking-search-wrap" style={{ maxWidth: 260, minWidth: 180 }}>
            <Search size={14} style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="ranking-search-input"
              value={teacherSearch}
              onChange={(e) => setTeacherSearch(e.target.value)}
              placeholder="선생님 이름 검색"
            />
          </div>
        </div>

        <div className="mega-teacher-pills" style={{ maxHeight: 220, overflowY: 'auto', paddingRight: 4 }}>
          {filteredTeachers.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`mega-teacher-pill ${selectedTeacher?.id === t.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedTeacherId(t.id);
                setSelectedCourseId(null);
              }}
            >
              <span className="mega-subject-badge">{t.group || t.subject}</span>
              <strong>{t.name}</strong>
              {(t.courses || []).length > 0 && (
                <span className="section-sub">({(t.courses || []).length})</span>
              )}
            </button>
          ))}
          {filteredTeachers.length === 0 && (
            <span className="section-sub">일치하는 선생님이 없습니다. 위 [+ 선생님 추가]로 직접 추가할 수 있어요.</span>
          )}
        </div>

        {showAddTeacher && (
          <form onSubmit={handleAddTeacher} className="mega-inline-form">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <select
                className="todo-select"
                style={{ padding: '8px 10px' }}
                value={newTeacherSubject}
                onChange={(e) => setNewTeacherSubject(e.target.value)}
              >
                {MEGASTUDY_SUBJECTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <input
                type="text"
                className="text-input"
                placeholder="선생님 성함 (예: 김동욱, 조정식)"
                value={newTeacherName}
                onChange={(e) => setNewTeacherName(e.target.value)}
                required
              />
              <input
                type="url"
                className="text-input"
                placeholder="커리큘럼 페이지 주소 (선택)"
                value={newTeacherUrl}
                onChange={(e) => setNewTeacherUrl(e.target.value)}
              />
              <button type="submit" className="btn-primary">추가</button>
            </div>
          </form>
        )}
      </section>

      {/* Selected Teacher Curriculum */}
      {selectedTeacher && (
        <section className="card">
          <div className="card-header">
            <div className="card-title-group">
              <BookOpen size={16} style={{ color: 'var(--accent-text)' }} />
              <span className="section-label">
                {selectedTeacher.name} 선생님 커리큘럼
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {selectedTeacher.url && (
                <a
                  href={selectedTeacher.url}
                  target="_blank"
                  rel="noreferrer"
                  className="tool-pill"
                  style={{ textDecoration: 'none' }}
                >
                  <ExternalLink size={12} />
                  공식 커리큘럼
                </a>
              )}
              <button
                type="button"
                className="tool-pill active"
                onClick={() => setShowAddCourse((v) => !v)}
              >
                <Plus size={12} />
                강좌 추가
              </button>
              {teachers.length > 1 && (
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => handleDeleteTeacher(selectedTeacher.id)}
                  title="선생님 삭제"
                >
                  <Trash2 size={14} style={{ color: 'var(--danger)' }} />
                </button>
              )}
            </div>
          </div>

          {showAddCourse && (
            <form onSubmit={handleAddCourse} className="mega-inline-form" style={{ marginBottom: 14 }}>
              <div className="form-stack" style={{ gap: 8 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    className="text-input"
                    style={{ maxWidth: 130 }}
                    placeholder="단계 (예: 개념)"
                    value={newCourseStep}
                    onChange={(e) => setNewCourseStep(e.target.value)}
                  />
                  <input
                    type="text"
                    className="text-input"
                    placeholder="강좌명 (예: 시발점 공통수학1)"
                    value={newCourseTitle}
                    onChange={(e) => setNewCourseTitle(e.target.value)}
                    required
                  />
                  <input
                    type="number"
                    min="1"
                    max="200"
                    className="text-input"
                    style={{ maxWidth: 95 }}
                    placeholder="강의 수"
                    value={newCourseCount}
                    onChange={(e) => setNewCourseCount(e.target.value)}
                  />
                </div>
                <textarea
                  className="memo-input"
                  rows={3}
                  placeholder="(선택) 메가스터디 강의목차 표를 복사해서 붙여넣으면 1강~N강 제목·시간이 자동으로 들어갑니다!"
                  value={newCoursePaste}
                  onChange={(e) => setNewCoursePaste(e.target.value)}
                />
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="submit" className="btn-primary">강좌 등록하기</button>
                  <button type="button" className="btn-secondary" onClick={() => setShowAddCourse(false)}>취소</button>
                </div>
              </div>
            </form>
          )}

          {(selectedTeacher.courses || []).length === 0 ? (
            <div className="empty-hint" style={{ padding: 24 }}>
              아직 등록된 강좌가 없습니다. 위 <strong>+ 강좌 추가</strong> 버튼으로 원하는 강좌와 1강~N강 목차를 넣어보세요!
            </div>
          ) : (
            <div className="mega-course-grid">
              {(selectedTeacher.courses || []).map((course) => {
                const st = getCourseStats(course);
                const hasLectures = st.total > 0;
                return (
                  <div
                    key={course.id}
                    className="mega-course-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      setSelectedCourseId(course.id);
                      setLectureFilter('all');
                      setShowImportLectures(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setSelectedCourseId(course.id);
                        setLectureFilter('all');
                      }
                    }}
                  >
                    <div className="mega-course-card-top">
                      <span className="quote-no">{course.step}</span>
                      <button
                        type="button"
                        className="icon-btn"
                        style={{ width: 24, height: 24 }}
                        aria-label={`${course.title} 삭제`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteCourse(course.id);
                        }}
                      >
                        <Trash2 size={13} style={{ color: 'var(--text-muted)' }} />
                      </button>
                    </div>

                    <div className="mega-course-title">{course.title}</div>

                    {hasLectures ? (
                      <>
                        <div className="progress-track" style={{ height: 7, margin: '8px 0 5px' }}>
                          <div className="progress-fill" style={{ width: `${st.pct}%` }} />
                        </div>
                        <div className="progress-meta">
                          <span>
                            <strong>{st.doneCount} / {st.total}강</strong> ({st.pct}%)
                          </span>
                          {st.todayCount > 0 ? (
                            <span style={{ color: 'var(--accent-text)', fontWeight: 800 }}>
                              오늘 {st.todayCount}강 ✓
                            </span>
                          ) : (
                            <span>목차 열기 →</span>
                          )}
                        </div>
                      </>
                    ) : (
                      <div className="section-sub" style={{ marginTop: 8 }}>
                        클릭해서 목차 붙여넣기 / 강의 수 설정 →
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
