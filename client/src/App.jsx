import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">M</div>
          <span>Maven</span>
        </div>

        <nav className="nav">
          <p className="nav-label">MAIN</p>

          <a className="nav-item active">
            <span>⌂</span>
            Dashboard
          </a>

          <a className="nav-item">
            <span>✓</span>
            Tasks
          </a>

          <a className="nav-item">
            <span>▣</span>
            Calendar
          </a>

          <p className="nav-label">INSIGHTS</p>

          <a className="nav-item">
            <span>◔</span>
            Weekly Report
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-card">
            <div className="avatar">A</div>
            <div>
              <strong>Akanksha</strong>
              <small>Personal Workspace</small>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        <header className="topbar">
          <div>
            <p className="greeting">Good morning, Akanksha</p>
            <h1>Here's your day at a glance.</h1>
          </div>

          <button className="profile-button">
            A
          </button>
        </header>

        {/* Stats */}
        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon purple">✓</div>
            <div>
              <span>Tasks Today</span>
              <strong>6</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">◷</div>
            <div>
              <span>Completed</span>
              <strong>3</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">!</div>
            <div>
              <span>Due Soon</span>
              <strong>2</strong>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">%</div>
            <div>
              <span>Progress</span>
              <strong>50%</strong>
            </div>
          </div>
        </section>

        <section className="content-grid">
          {/* Tasks */}
          <div className="panel tasks-panel">
            <div className="panel-header">
              <div>
                <h2>Today's Tasks</h2>
                <p>Stay focused on what matters.</p>
              </div>

              <button className="add-button">+ Add Task</button>
            </div>

            <div className="task-list">
              <div className="task">
                <div className="check"></div>
                <div className="task-info">
                  <strong>Complete Maven Project</strong>
                  <span>Finish frontend and connect APIs</span>
                </div>
                <span className="priority high">High</span>
              </div>

              <div className="task">
                <div className="check checked">✓</div>
                <div className="task-info">
                  <strong>Review backend APIs</strong>
                  <span>Authentication and task CRUD</span>
                </div>
                <span className="priority medium">Medium</span>
              </div>

              <div className="task">
                <div className="check"></div>
                <div className="task-info">
                  <strong>Prepare weekly report</strong>
                  <span>Review this week's progress</span>
                </div>
                <span className="priority low">Low</span>
              </div>

              <div className="task">
                <div className="check"></div>
                <div className="task-info">
                  <strong>Plan tomorrow</strong>
                  <span>Organize upcoming tasks</span>
                </div>
                <span className="priority medium">Medium</span>
              </div>
            </div>

            <button className="view-all">View all tasks →</button>
          </div>

          {/* Right column */}
          <div className="right-column">
            <div className="panel progress-panel">
              <div className="panel-header">
                <div>
                  <h2>Weekly Progress</h2>
                  <p>Your productivity this week.</p>
                </div>
              </div>

              <div className="progress-number">
                <strong>72%</strong>
                <span>completed</span>
              </div>

              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>

              <div className="progress-footer">
                <span>18 completed</span>
                <span>25 total</span>
              </div>
            </div>

            <div className="panel calendar-panel">
              <div className="panel-header">
                <div>
                  <h2>Upcoming</h2>
                  <p>Your next deadlines.</p>
                </div>
              </div>

              <div className="upcoming">
                <div className="date-box">
                  <strong>08</strong>
                  <span>AUG</span>
                </div>

                <div>
                  <strong>Finish project</strong>
                  <span>Maven UI & integration</span>
                </div>
              </div>

              <div className="upcoming">
                <div className="date-box">
                  <strong>10</strong>
                  <span>AUG</span>
                </div>

                <div>
                  <strong>Weekly review</strong>
                  <span>Review productivity</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;