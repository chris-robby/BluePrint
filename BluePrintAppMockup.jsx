import React, { useState } from 'react';

const BluePrintAppMockup = () => {
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [currentTab, setCurrentTab] = useState('home');
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Exercise 30 min', completed: true },
    { id: 2, text: 'Log meals', completed: true },
    { id: 3, text: 'Drink 2L water', completed: true },
    { id: 4, text: 'Evening walk', completed: false },
    { id: 5, text: 'Review tomorrow\'s plan', completed: false },
  ]);
  const [showReflection, setShowReflection] = useState(false);
  const [reflectionStep, setReflectionStep] = useState(1);

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = (completedCount / tasks.length) * 100;

  // Phone Frame Component
  const PhoneFrame = ({ children }) => (
    <div style={{
      width: '375px',
      height: '812px',
      backgroundColor: '#1C1C1E',
      borderRadius: '40px',
      padding: '20px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.1)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
    }}>
      {/* Notch */}
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '150px',
        height: '30px',
        backgroundColor: '#000',
        borderRadius: '20px',
        zIndex: 100,
      }} />
      
      {/* Screen Content */}
      <div style={{
        marginTop: '30px',
        height: 'calc(100% - 30px)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {children}
      </div>
    </div>
  );

  // Bottom Tab Bar
  const TabBar = () => (
    <div style={{
      display: 'flex',
      justifyContent: 'space-around',
      padding: '12px 0 20px',
      backgroundColor: '#2C2C2E',
      borderRadius: '20px 20px 0 0',
      marginTop: 'auto',
    }}>
      {[
        { id: 'home', icon: '🏠', label: 'Home' },
        { id: 'goals', icon: '📐', label: 'Goals' },
        { id: 'stats', icon: '📊', label: 'Stats' },
        { id: 'settings', icon: '⚙️', label: 'Settings' },
      ].map(tab => (
        <button
          key={tab.id}
          onClick={() => {
            setCurrentTab(tab.id);
            setCurrentScreen(tab.id === 'home' ? 'dashboard' : tab.id);
          }}
          style={{
            background: 'none',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
            opacity: currentTab === tab.id ? 1 : 0.5,
          }}
        >
          <span style={{ fontSize: '24px' }}>{tab.icon}</span>
          <span style={{ 
            fontSize: '10px', 
            color: currentTab === tab.id ? '#F5A623' : '#A1A1A6',
            fontWeight: currentTab === tab.id ? '600' : '400',
          }}>
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );

  // Dashboard Screen
  const DashboardScreen = () => (
    <>
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '20px' }}>
        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ 
            color: '#F5F5F5', 
            fontSize: '28px', 
            fontWeight: '700',
            margin: '0 0 4px 0',
          }}>
            Good morning, Alex
          </h1>
          <p style={{ color: '#A1A1A6', fontSize: '14px', margin: 0 }}>
            Day 12 of your journey
          </p>
        </div>

        {/* Today's Focus Card */}
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '24px',
          border: '1px solid #3A3A3C',
        }}>
          <p style={{ 
            color: '#A1A1A6', 
            fontSize: '12px', 
            fontWeight: '600',
            letterSpacing: '0.5px',
            margin: '0 0 12px 0',
          }}>
            TODAY'S FOCUS
          </p>
          <p style={{ color: '#F5F5F5', fontSize: '16px', margin: '0 0 12px 0' }}>
            {completedCount}/{tasks.length} tasks completed
          </p>
          <div style={{
            height: '8px',
            backgroundColor: '#3A3A3C',
            borderRadius: '4px',
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              backgroundColor: '#F5A623',
              borderRadius: '4px',
              transition: 'width 0.3s ease',
            }} />
          </div>
          <p style={{ 
            color: '#A1A1A6', 
            fontSize: '14px', 
            margin: '8px 0 0 0',
            textAlign: 'right',
          }}>
            {Math.round(progress)}%
          </p>
        </div>

        {/* Tasks Section */}
        <div>
          <h2 style={{ 
            color: '#F5F5F5', 
            fontSize: '18px', 
            fontWeight: '600',
            margin: '0 0 16px 0',
          }}>
            Today's Tasks
          </h2>
          
          {tasks.map(task => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              style={{
                backgroundColor: '#2C2C2E',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                border: '1px solid #3A3A3C',
                transition: 'transform 0.1s ease',
              }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                border: task.completed ? 'none' : '2px solid #F5A623',
                backgroundColor: task.completed ? '#F5A623' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}>
                {task.completed && (
                  <span style={{ color: '#1C1C1E', fontSize: '14px', fontWeight: 'bold' }}>✓</span>
                )}
              </div>
              <span style={{
                color: task.completed ? '#636366' : '#F5F5F5',
                fontSize: '16px',
                textDecoration: task.completed ? 'line-through' : 'none',
                transition: 'all 0.2s ease',
              }}>
                {task.text}
              </span>
            </div>
          ))}
        </div>

        {/* End Day Button */}
        <button
          onClick={() => setShowReflection(true)}
          style={{
            width: '100%',
            padding: '16px',
            backgroundColor: '#F5A623',
            border: 'none',
            borderRadius: '12px',
            color: '#1C1C1E',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            marginTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          End Day & Reflect
          <span>→</span>
        </button>
      </div>
      <TabBar />
    </>
  );

  // Goals List Screen
  const GoalsScreen = () => (
    <>
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '20px' }}>
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ 
            color: '#F5F5F5', 
            fontSize: '28px', 
            fontWeight: '700',
            margin: '0 0 4px 0',
          }}>
            My Goals
          </h1>
          <p style={{ color: '#A1A1A6', fontSize: '14px', margin: 0 }}>
            2 of 3 slots used
          </p>
        </div>

        {/* Goal Card 1 */}
        <div 
          onClick={() => setCurrentScreen('goalDetail')}
          style={{
            backgroundColor: '#2C2C2E',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '12px',
            border: '1px solid #3A3A3C',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '24px' }}>🏃</span>
            <h3 style={{ color: '#F5F5F5', fontSize: '18px', fontWeight: '600', margin: 0 }}>
              Lose 10kg
            </h3>
          </div>
          <p style={{ color: '#A1A1A6', fontSize: '14px', margin: '0 0 12px 0' }}>
            Day 12 • 68% on track
          </p>
          <div style={{
            height: '6px',
            backgroundColor: '#3A3A3C',
            borderRadius: '3px',
            overflow: 'hidden',
            marginBottom: '12px',
          }}>
            <div style={{
              width: '68%',
              height: '100%',
              backgroundColor: '#7CB342',
              borderRadius: '3px',
            }} />
          </div>
          <p style={{ color: '#636366', fontSize: '12px', margin: 0 }}>
            Due: March 31, 2026
          </p>
        </div>

        {/* Goal Card 2 */}
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '12px',
          border: '1px solid #3A3A3C',
          cursor: 'pointer',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span style={{ fontSize: '24px' }}>💼</span>
            <h3 style={{ color: '#F5F5F5', fontSize: '18px', fontWeight: '600', margin: 0 }}>
              Side Business
            </h3>
          </div>
          <p style={{ color: '#A1A1A6', fontSize: '14px', margin: '0 0 12px 0' }}>
            Day 8 • 45% on track
          </p>
          <div style={{
            height: '6px',
            backgroundColor: '#3A3A3C',
            borderRadius: '3px',
            overflow: 'hidden',
            marginBottom: '12px',
          }}>
            <div style={{
              width: '45%',
              height: '100%',
              backgroundColor: '#FF8A65',
              borderRadius: '3px',
            }} />
          </div>
          <p style={{ color: '#636366', fontSize: '12px', margin: 0 }}>
            Due: June 30, 2026
          </p>
        </div>

        {/* Add Goal Card */}
        <div style={{
          backgroundColor: 'transparent',
          borderRadius: '16px',
          padding: '20px',
          border: '2px dashed #3A3A3C',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          minHeight: '100px',
        }}>
          <span style={{ fontSize: '32px', marginBottom: '8px', opacity: 0.5 }}>+</span>
          <p style={{ color: '#636366', fontSize: '14px', margin: 0 }}>Add New Goal</p>
          <p style={{ color: '#4A4A4C', fontSize: '12px', margin: '4px 0 0 0' }}>
            (1 slot remaining)
          </p>
        </div>
      </div>
      <TabBar />
    </>
  );

  // Goal Detail Screen
  const GoalDetailScreen = () => {
    const [activeTab, setActiveTab] = useState('tasks');
    
    return (
      <>
        <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '20px' }}>
          {/* Back Button */}
          <button
            onClick={() => setCurrentScreen('goals')}
            style={{
              background: 'none',
              border: 'none',
              color: '#F5A623',
              fontSize: '16px',
              cursor: 'pointer',
              padding: '0',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            ← Back
          </button>

          {/* Goal Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span style={{ fontSize: '32px' }}>🏃</span>
            <h1 style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '700', margin: 0 }}>
              Lose 10kg
            </h1>
          </div>
          <p style={{ color: '#A1A1A6', fontSize: '14px', margin: '0 0 20px 0', lineHeight: '1.5' }}>
            "By March 31, 2026, I will lose 10kg by exercising 4x per week..."
          </p>

          {/* Progress Card */}
          <div style={{
            backgroundColor: '#2C2C2E',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '20px',
            border: '1px solid #3A3A3C',
          }}>
            <p style={{ color: '#A1A1A6', fontSize: '12px', fontWeight: '600', margin: '0 0 12px 0' }}>
              PROGRESS
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ color: '#F5A623', fontSize: '32px', fontWeight: '700' }}>68%</span>
              <span style={{ color: '#A1A1A6', fontSize: '14px', alignSelf: 'flex-end' }}>
                Day 12 of 90
              </span>
            </div>
            <div style={{
              height: '8px',
              backgroundColor: '#3A3A3C',
              borderRadius: '4px',
              overflow: 'hidden',
              marginBottom: '12px',
            }}>
              <div style={{
                width: '68%',
                height: '100%',
                backgroundColor: '#F5A623',
                borderRadius: '4px',
              }} />
            </div>
            <p style={{ color: '#A1A1A6', fontSize: '14px', margin: 0 }}>
              Current: 75kg → 72kg | Target: 65kg
            </p>
          </div>

          {/* Tab Buttons */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
            <button
              onClick={() => setActiveTab('tasks')}
              style={{
                flex: 1,
                padding: '12px',
                backgroundColor: activeTab === 'tasks' ? '#F5A623' : '#2C2C2E',
                border: activeTab === 'tasks' ? 'none' : '1px solid #3A3A3C',
                borderRadius: '12px',
                color: activeTab === 'tasks' ? '#1C1C1E' : '#A1A1A6',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              Process Tasks
            </button>
            <button
              onClick={() => setActiveTab('rules')}
              style={{
                flex: 1,
                padding: '12px',
                backgroundColor: activeTab === 'rules' ? '#F5A623' : '#2C2C2E',
                border: activeTab === 'rules' ? 'none' : '1px solid #3A3A3C',
                borderRadius: '12px',
                color: activeTab === 'rules' ? '#1C1C1E' : '#A1A1A6',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              If-Then Rules
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'tasks' ? (
            <>
              <h3 style={{ color: '#F5F5F5', fontSize: '16px', fontWeight: '600', margin: '0 0 12px 0' }}>
                Daily Tasks
              </h3>
              {['Exercise 30 min', 'Log meals', 'Drink 2L water'].map((task, i) => (
                <div key={i} style={{
                  backgroundColor: '#2C2C2E',
                  borderRadius: '12px',
                  padding: '14px 16px',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  border: '1px solid #3A3A3C',
                }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: '2px solid #F5A623',
                  }} />
                  <span style={{ color: '#F5F5F5', fontSize: '15px' }}>{task}</span>
                  <span style={{ color: '#636366', fontSize: '12px', marginLeft: 'auto' }}>Daily</span>
                </div>
              ))}
              
              <h3 style={{ color: '#F5F5F5', fontSize: '16px', fontWeight: '600', margin: '20px 0 12px 0' }}>
                Weekly Tasks
              </h3>
              {['Weigh-in (Sunday)', 'Meal prep (Sunday)'].map((task, i) => (
                <div key={i} style={{
                  backgroundColor: '#2C2C2E',
                  borderRadius: '12px',
                  padding: '14px 16px',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  border: '1px solid #3A3A3C',
                }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: '2px solid #4ECDC4',
                  }} />
                  <span style={{ color: '#F5F5F5', fontSize: '15px' }}>{task}</span>
                  <span style={{ color: '#636366', fontSize: '12px', marginLeft: 'auto' }}>Weekly</span>
                </div>
              ))}
            </>
          ) : (
            <>
              <div style={{
                backgroundColor: '#2C2C2E',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '12px',
                border: '1px solid #3A3A3C',
              }}>
                <p style={{ color: '#F5A623', fontSize: '14px', fontWeight: '600', margin: '0 0 4px 0' }}>
                  IF I feel unmotivated
                </p>
                <div style={{ height: '1px', backgroundColor: '#3A3A3C', margin: '8px 0' }} />
                <p style={{ color: '#F5F5F5', fontSize: '14px', margin: '0 0 12px 0' }}>
                  THEN I'll exercise for just 5 minutes
                </p>
                <p style={{ color: '#7CB342', fontSize: '12px', margin: 0 }}>
                  ✓ Used 3 times
                </p>
              </div>

              <div style={{
                backgroundColor: '#2C2C2E',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '12px',
                border: '1px solid #3A3A3C',
              }}>
                <p style={{ color: '#F5A623', fontSize: '14px', fontWeight: '600', margin: '0 0 4px 0' }}>
                  IF I miss a day
                </p>
                <div style={{ height: '1px', backgroundColor: '#3A3A3C', margin: '8px 0' }} />
                <p style={{ color: '#F5F5F5', fontSize: '14px', margin: '0 0 12px 0' }}>
                  THEN I'll resume immediately, no guilt
                </p>
                <p style={{ color: '#7CB342', fontSize: '12px', margin: 0 }}>
                  ✓ Used 1 time
                </p>
              </div>

              <button style={{
                width: '100%',
                padding: '14px',
                backgroundColor: 'transparent',
                border: '2px dashed #3A3A3C',
                borderRadius: '12px',
                color: '#636366',
                fontSize: '14px',
                cursor: 'pointer',
              }}>
                + Add New If-Then Rule
              </button>
            </>
          )}
        </div>
        <TabBar />
      </>
    );
  };

  // Stats Screen
  const StatsScreen = () => (
    <>
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '20px' }}>
        <h1 style={{ 
          color: '#F5F5F5', 
          fontSize: '28px', 
          fontWeight: '700',
          margin: '0 0 24px 0',
        }}>
          Statistics
        </h1>

        {/* Overall Execution Card */}
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '16px',
          border: '1px solid #3A3A3C',
        }}>
          <p style={{ color: '#A1A1A6', fontSize: '12px', fontWeight: '600', margin: '0 0 16px 0' }}>
            OVERALL EXECUTION
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
            <div>
              <p style={{ color: '#A1A1A6', fontSize: '12px', margin: '0 0 4px 0' }}>This Week</p>
              <p style={{ color: '#F5F5F5', fontSize: '32px', fontWeight: '700', margin: 0 }}>71%</p>
            </div>
            <div>
              <p style={{ color: '#A1A1A6', fontSize: '12px', margin: '0 0 4px 0' }}>Last Week</p>
              <p style={{ color: '#636366', fontSize: '32px', fontWeight: '700', margin: 0 }}>65%</p>
            </div>
          </div>
          <p style={{ color: '#7CB342', fontSize: '14px', textAlign: 'center', margin: '12px 0 0 0' }}>
            ↑ 6% improvement
          </p>
        </div>

        {/* 30-Day View */}
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '16px',
          border: '1px solid #3A3A3C',
        }}>
          <p style={{ color: '#A1A1A6', fontSize: '12px', fontWeight: '600', margin: '0 0 16px 0' }}>
            30-DAY VIEW
          </p>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {Array(30).fill(0).map((_, i) => (
              <div key={i} style={{
                width: '16px',
                height: '16px',
                borderRadius: '3px',
                backgroundColor: Math.random() > 0.3 ? '#7CB342' : '#3A3A3C',
              }} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: '#7CB342' }} />
              <span style={{ color: '#A1A1A6', fontSize: '12px' }}>80%+ execution</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '2px', backgroundColor: '#3A3A3C' }} />
              <span style={{ color: '#A1A1A6', fontSize: '12px' }}>Below 80%</span>
            </div>
          </div>
        </div>

        {/* Streaks */}
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '16px',
          border: '1px solid #3A3A3C',
        }}>
          <p style={{ color: '#A1A1A6', fontSize: '12px', fontWeight: '600', margin: '0 0 16px 0' }}>
            STREAKS
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: '#A1A1A6', fontSize: '12px', margin: '0 0 4px 0' }}>Current</p>
              <p style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '700', margin: 0 }}>
                🔥 12 days
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: '#A1A1A6', fontSize: '12px', margin: '0 0 4px 0' }}>Best</p>
              <p style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '700', margin: 0 }}>
                🏆 18 days
              </p>
            </div>
          </div>
        </div>

        {/* If-Then Usage */}
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '16px',
          padding: '20px',
          border: '1px solid #3A3A3C',
        }}>
          <p style={{ color: '#A1A1A6', fontSize: '12px', fontWeight: '600', margin: '0 0 12px 0' }}>
            IF-THEN RULES USED
          </p>
          <p style={{ color: '#F5F5F5', fontSize: '16px', margin: '0 0 4px 0' }}>
            This week: <span style={{ color: '#F5A623', fontWeight: '600' }}>4 times</span>
          </p>
          <p style={{ color: '#A1A1A6', fontSize: '14px', margin: 0 }}>
            Most used: "5 min rule"
          </p>
        </div>
      </div>
      <TabBar />
    </>
  );

  // Settings Screen
  const SettingsScreen = () => (
    <>
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '20px' }}>
        <h1 style={{ 
          color: '#F5F5F5', 
          fontSize: '28px', 
          fontWeight: '700',
          margin: '0 0 24px 0',
        }}>
          Settings
        </h1>

        {/* Account */}
        <p style={{ color: '#A1A1A6', fontSize: '12px', fontWeight: '600', margin: '0 0 12px 0' }}>
          ACCOUNT
        </p>
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '24px',
          border: '1px solid #3A3A3C',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <p style={{ color: '#F5F5F5', fontSize: '16px', fontWeight: '500', margin: '0 0 4px 0' }}>
              Alex Thompson
            </p>
            <p style={{ color: '#A1A1A6', fontSize: '14px', margin: 0 }}>
              alex@email.com
            </p>
          </div>
          <span style={{ color: '#636366' }}>→</span>
        </div>

        {/* Notifications */}
        <p style={{ color: '#A1A1A6', fontSize: '12px', fontWeight: '600', margin: '0 0 12px 0' }}>
          NOTIFICATIONS
        </p>
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '8px',
          border: '1px solid #3A3A3C',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <p style={{ color: '#F5F5F5', fontSize: '16px', margin: '0 0 4px 0' }}>Daily reminder</p>
            <p style={{ color: '#A1A1A6', fontSize: '14px', margin: 0 }}>Time: 9:00 PM</p>
          </div>
          <div style={{
            width: '50px',
            height: '30px',
            backgroundColor: '#F5A623',
            borderRadius: '15px',
            position: 'relative',
          }}>
            <div style={{
              width: '26px',
              height: '26px',
              backgroundColor: '#FFF',
              borderRadius: '50%',
              position: 'absolute',
              right: '2px',
              top: '2px',
            }} />
          </div>
        </div>
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '24px',
          border: '1px solid #3A3A3C',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <p style={{ color: '#F5F5F5', fontSize: '16px', margin: '0 0 4px 0' }}>Weekly review</p>
            <p style={{ color: '#A1A1A6', fontSize: '14px', margin: 0 }}>Day: Sunday</p>
          </div>
          <div style={{
            width: '50px',
            height: '30px',
            backgroundColor: '#F5A623',
            borderRadius: '15px',
            position: 'relative',
          }}>
            <div style={{
              width: '26px',
              height: '26px',
              backgroundColor: '#FFF',
              borderRadius: '50%',
              position: 'absolute',
              right: '2px',
              top: '2px',
            }} />
          </div>
        </div>

        {/* Review Cycles */}
        <p style={{ color: '#A1A1A6', fontSize: '12px', fontWeight: '600', margin: '0 0 12px 0' }}>
          REVIEW CYCLES
        </p>
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '24px',
          border: '1px solid #3A3A3C',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ color: '#F5F5F5', fontSize: '16px', margin: 0 }}>Cycle length</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#A1A1A6' }}>30 days</span>
            <span style={{ color: '#636366' }}>→</span>
          </div>
        </div>

        {/* Data */}
        <p style={{ color: '#A1A1A6', fontSize: '12px', fontWeight: '600', margin: '0 0 12px 0' }}>
          DATA
        </p>
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '8px',
          border: '1px solid #3A3A3C',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ color: '#F5F5F5', fontSize: '16px', margin: 0 }}>Export my data</p>
          <span style={{ color: '#636366' }}>→</span>
        </div>
        <div style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '12px',
          padding: '16px',
          border: '1px solid #3A3A3C',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{ color: '#FF6B6B', fontSize: '16px', margin: 0 }}>Delete account</p>
          <span style={{ color: '#636366' }}>→</span>
        </div>
      </div>
      <TabBar />
    </>
  );

  // Daily Reflection Modal
  const ReflectionModal = () => (
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.8)',
      display: 'flex',
      alignItems: 'flex-end',
      zIndex: 1000,
    }}>
      <div style={{
        width: '100%',
        backgroundColor: '#2C2C2E',
        borderRadius: '24px 24px 0 0',
        padding: '24px 20px 40px',
      }}>
        {reflectionStep === 1 ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ color: '#F5F5F5', fontSize: '20px', fontWeight: '600', margin: 0 }}>
                Daily Reflection
              </h2>
              <button
                onClick={() => { setShowReflection(false); setReflectionStep(1); }}
                style={{ background: 'none', border: 'none', color: '#A1A1A6', fontSize: '24px', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>
            <p style={{ color: '#A1A1A6', fontSize: '14px', margin: '0 0 24px 0' }}>
              January 19, 2026 • Quick check-in (2 min)
            </p>

            <p style={{ color: '#F5F5F5', fontSize: '16px', margin: '0 0 16px 0' }}>
              Did you execute today's process tasks?
            </p>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              {['Yes', 'Some', 'No'].map(option => (
                <button
                  key={option}
                  style={{
                    flex: 1,
                    padding: '14px',
                    backgroundColor: '#3A3A3C',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#F5F5F5',
                    fontSize: '15px',
                    cursor: 'pointer',
                  }}
                >
                  {option}
                </button>
              ))}
            </div>

            <p style={{ color: '#F5F5F5', fontSize: '16px', margin: '0 0 16px 0' }}>
              Did you use any If-Then rules today?
            </p>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              {['Yes', 'No'].map(option => (
                <button
                  key={option}
                  style={{
                    flex: 1,
                    padding: '14px',
                    backgroundColor: '#3A3A3C',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#F5F5F5',
                    fontSize: '15px',
                    cursor: 'pointer',
                  }}
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              onClick={() => setReflectionStep(2)}
              style={{
                width: '100%',
                padding: '16px',
                backgroundColor: '#F5A623',
                border: 'none',
                borderRadius: '12px',
                color: '#1C1C1E',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              Complete Check-in
            </button>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              width: '80px',
              height: '80px',
              backgroundColor: '#7CB342',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
            }}>
              <span style={{ fontSize: '40px', color: '#FFF' }}>✓</span>
            </div>
            <h2 style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '600', margin: '0 0 8px 0' }}>
              Day 12 Complete
            </h2>
            <p style={{ color: '#A1A1A6', fontSize: '16px', margin: '0 0 24px 0' }}>
              You're building the habit.
            </p>
            
            <div style={{
              backgroundColor: '#3A3A3C',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '24px',
            }}>
              <p style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '700', margin: 0 }}>
                🔥 12 day streak
              </p>
            </div>
            
            <p style={{ color: '#A1A1A6', fontSize: '14px', margin: '0 0 24px 0' }}>
              This week: 5/7 days executed fully
            </p>
            <p style={{ color: '#F5F5F5', fontSize: '16px', margin: '0 0 24px 0' }}>
              Keep going. Systems work.
            </p>

            <button
              onClick={() => { setShowReflection(false); setReflectionStep(1); }}
              style={{
                width: '100%',
                padding: '16px',
                backgroundColor: '#F5A623',
                border: 'none',
                borderRadius: '12px',
                color: '#1C1C1E',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // Screen Router
  const renderScreen = () => {
    switch(currentScreen) {
      case 'dashboard': return <DashboardScreen />;
      case 'goals': return <GoalsScreen />;
      case 'goalDetail': return <GoalDetailScreen />;
      case 'stats': return <StatsScreen />;
      case 'settings': return <SettingsScreen />;
      default: return <DashboardScreen />;
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
    }}>
      <div>
        <h1 style={{ 
          color: '#F5F5F5', 
          textAlign: 'center', 
          marginBottom: '8px',
          fontSize: '24px',
          fontWeight: '600',
        }}>
          BluePrint App Preview
        </h1>
        <p style={{ 
          color: '#636366', 
          textAlign: 'center', 
          marginBottom: '32px',
          fontSize: '14px',
        }}>
          Interactive mockup • Click around to explore
        </p>
        
        <PhoneFrame>
          {renderScreen()}
          {showReflection && <ReflectionModal />}
        </PhoneFrame>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '8px', 
          marginTop: '24px',
          flexWrap: 'wrap',
        }}>
          {['dashboard', 'goals', 'goalDetail', 'stats', 'settings'].map(screen => (
            <button
              key={screen}
              onClick={() => {
                setCurrentScreen(screen);
                if (screen === 'dashboard') setCurrentTab('home');
                else if (screen === 'goals' || screen === 'goalDetail') setCurrentTab('goals');
                else if (screen === 'stats') setCurrentTab('stats');
                else if (screen === 'settings') setCurrentTab('settings');
              }}
              style={{
                padding: '8px 16px',
                backgroundColor: currentScreen === screen ? '#F5A623' : '#2C2C2E',
                border: 'none',
                borderRadius: '8px',
                color: currentScreen === screen ? '#1C1C1E' : '#A1A1A6',
                fontSize: '12px',
                cursor: 'pointer',
                textTransform: 'capitalize',
              }}
            >
              {screen === 'goalDetail' ? 'Goal Detail' : screen}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BluePrintAppMockup;
