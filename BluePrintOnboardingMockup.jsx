import React, { useState } from 'react';

const BluePrintOnboardingMockup = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [goalInput, setGoalInput] = useState('Get healthier');
  const [specificGoal, setSpecificGoal] = useState('Lose 10kg');
  const [measureGoal, setMeasureGoal] = useState('Weekly weigh-in');
  const [selectedTasks, setSelectedTasks] = useState([0, 1, 2]);
  const [selectedRules, setSelectedRules] = useState([0, 1]);

  const steps = [
    'welcome',
    'framework',
    'promise',
    'commitment',
    'goalInput',
    'goalRefine',
    'goalPreview',
    'processTasks',
    'ifThenRules',
    'complete'
  ];

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const toggleTask = (index) => {
    setSelectedTasks(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const toggleRule = (index) => {
    setSelectedRules(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  // Phone Frame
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

  // Dot Indicator
  const DotIndicator = ({ total, current }) => (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: 'auto', paddingBottom: '20px' }}>
      {Array(total).fill(0).map((_, i) => (
        <div key={i} style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: i === current ? '#F5A623' : '#3A3A3C',
          transition: 'background-color 0.3s ease',
        }} />
      ))}
    </div>
  );

  // Step Indicator for Goal Creation
  const StepIndicator = ({ current, total }) => (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      marginBottom: '24px',
    }}>
      <button
        onClick={prevStep}
        style={{
          background: 'none',
          border: 'none',
          color: '#F5A623',
          fontSize: '16px',
          cursor: 'pointer',
          padding: '8px 0',
        }}
      >
        ← Back
      </button>
      <span style={{ color: '#636366', fontSize: '14px' }}>
        {current}/{total}
      </span>
    </div>
  );

  // Welcome Screen
  const WelcomeScreen = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
      <div style={{
        width: '100px',
        height: '100px',
        backgroundColor: '#F5A623',
        borderRadius: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '32px',
        boxShadow: '0 20px 40px rgba(245, 166, 35, 0.3)',
      }}>
        <span style={{ fontSize: '48px' }}>📐</span>
      </div>
      
      <h1 style={{ color: '#F5F5F5', fontSize: '36px', fontWeight: '700', margin: '0 0 8px 0' }}>
        BluePrint
      </h1>
      
      <p style={{ color: '#A1A1A6', fontSize: '16px', fontStyle: 'italic', margin: '0 0 16px 0' }}>
        "Goals don't create success.<br/>Systems do."
      </p>
      
      <p style={{ color: '#636366', fontSize: '14px', margin: '0 0 48px 0' }}>
        Transform your ambitions<br/>into daily execution.
      </p>

      <button
        onClick={nextStep}
        style={{
          width: '100%',
          maxWidth: '280px',
          padding: '18px 32px',
          backgroundColor: '#F5A623',
          border: 'none',
          borderRadius: '14px',
          color: '#1C1C1E',
          fontSize: '18px',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 10px 30px rgba(245, 166, 35, 0.3)',
        }}
      >
        Get Started
      </button>

      <DotIndicator total={4} current={0} />
    </div>
  );

  // Framework Screen
  const FrameworkScreen = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 0' }}>
      <h1 style={{ color: '#F5F5F5', fontSize: '28px', fontWeight: '700', margin: '0 0 32px 0', textAlign: 'center' }}>
        The Harvard Framework
      </h1>

      {[
        { num: '1', title: 'Clear Goals', desc: 'Written, specific, measurable' },
        { num: '2', title: 'Daily Systems', desc: 'Process over outcomes' },
        { num: '3', title: 'If-Then Rules', desc: 'Pre-planned responses' },
      ].map((item, i) => (
        <div key={i} style={{
          backgroundColor: '#2C2C2E',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '12px',
          border: '1px solid #3A3A3C',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: '#F5A623',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1C1C1E',
            fontSize: '20px',
            fontWeight: '700',
            flexShrink: 0,
          }}>
            {item.num}
          </div>
          <div>
            <p style={{ color: '#F5F5F5', fontSize: '18px', fontWeight: '600', margin: '0 0 4px 0' }}>
              {item.title}
            </p>
            <p style={{ color: '#A1A1A6', fontSize: '14px', margin: 0 }}>
              {item.desc}
            </p>
          </div>
        </div>
      ))}

      <div style={{ marginTop: 'auto' }}>
        <button
          onClick={nextStep}
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: '#F5A623',
            border: 'none',
            borderRadius: '14px',
            color: '#1C1C1E',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          Next
        </button>
      </div>

      <DotIndicator total={4} current={1} />
    </div>
  );

  // Promise Screen
  const PromiseScreen = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 0' }}>
      <h1 style={{ color: '#F5F5F5', fontSize: '28px', fontWeight: '700', margin: '0 0 32px 0' }}>
        What You'll Get
      </h1>

      {[
        'Maximum 3 focused goals',
        'Daily actionable tasks',
        'Obstacle-proof plans',
        'Weekly progress reviews',
        '30/60/90 day cycles',
      ].map((item, i) => (
        <div key={i} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '20px',
        }}>
          <div style={{
            width: '28px',
            height: '28px',
            backgroundColor: '#7CB342',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span style={{ color: '#FFF', fontSize: '14px', fontWeight: 'bold' }}>✓</span>
          </div>
          <p style={{ color: '#F5F5F5', fontSize: '16px', margin: 0 }}>
            {item}
          </p>
        </div>
      ))}

      <div style={{
        backgroundColor: '#2C2C2E',
        borderRadius: '12px',
        padding: '16px',
        marginTop: '16px',
        border: '1px solid #3A3A3C',
      }}>
        <p style={{ color: '#A1A1A6', fontSize: '14px', margin: 0, textAlign: 'center', fontStyle: 'italic' }}>
          No motivation needed.<br/>Just follow the system.
        </p>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <button
          onClick={nextStep}
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: '#F5A623',
            border: 'none',
            borderRadius: '14px',
            color: '#1C1C1E',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          Next
        </button>
      </div>

      <DotIndicator total={4} current={2} />
    </div>
  );

  // Commitment Screen
  const CommitmentScreen = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 0', textAlign: 'center' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 style={{ color: '#F5F5F5', fontSize: '28px', fontWeight: '700', margin: '0 0 24px 0' }}>
          One Small Ask
        </h1>

        <p style={{ color: '#A1A1A6', fontSize: '16px', margin: '0 0 8px 0', lineHeight: '1.6' }}>
          This framework requires<br/>daily check-ins.
        </p>
        
        <p style={{ color: '#F5A623', fontSize: '24px', fontWeight: '600', margin: '24px 0' }}>
          Just 2 minutes each day.
        </p>

        <p style={{ color: '#F5F5F5', fontSize: '18px', margin: 0 }}>
          Can you commit to that?
        </p>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <button
          onClick={nextStep}
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: '#F5A623',
            border: 'none',
            borderRadius: '14px',
            color: '#1C1C1E',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            marginBottom: '12px',
          }}
        >
          Yes, I'm Ready
        </button>
        <button
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: 'transparent',
            border: '1px solid #3A3A3C',
            borderRadius: '14px',
            color: '#636366',
            fontSize: '16px',
            cursor: 'pointer',
          }}
        >
          Not Right Now
        </button>
      </div>

      <DotIndicator total={4} current={3} />
    </div>
  );

  // Goal Input Screen
  const GoalInputScreen = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <StepIndicator current={1} total={5} />

      <h1 style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '700', margin: '0 0 8px 0' }}>
        What do you want to achieve?
      </h1>
      <p style={{ color: '#A1A1A6', fontSize: '14px', margin: '0 0 24px 0' }}>
        Don't overthink it. We'll refine it together.
      </p>

      <div style={{
        backgroundColor: '#2C2C2E',
        borderRadius: '16px',
        padding: '16px',
        border: '1px solid #3A3A3C',
        marginBottom: '24px',
      }}>
        <p style={{ color: '#636366', fontSize: '14px', margin: '0 0 8px 0' }}>I want to...</p>
        <textarea
          value={goalInput}
          onChange={(e) => setGoalInput(e.target.value)}
          placeholder="Enter your goal here..."
          style={{
            width: '100%',
            backgroundColor: 'transparent',
            border: 'none',
            color: '#F5F5F5',
            fontSize: '18px',
            resize: 'none',
            outline: 'none',
            minHeight: '80px',
            fontFamily: 'inherit',
          }}
        />
      </div>

      <p style={{ color: '#636366', fontSize: '14px', margin: '0 0 12px 0' }}>
        Examples:
      </p>
      {['Get healthier', 'Start a side business', 'Learn a new skill'].map((example, i) => (
        <button
          key={i}
          onClick={() => setGoalInput(example)}
          style={{
            display: 'block',
            width: '100%',
            textAlign: 'left',
            padding: '12px 16px',
            backgroundColor: '#2C2C2E',
            border: '1px solid #3A3A3C',
            borderRadius: '10px',
            color: '#A1A1A6',
            fontSize: '14px',
            cursor: 'pointer',
            marginBottom: '8px',
          }}
        >
          • {example}
        </button>
      ))}

      <div style={{ marginTop: 'auto', paddingBottom: '20px' }}>
        <button
          onClick={nextStep}
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: goalInput ? '#F5A623' : '#3A3A3C',
            border: 'none',
            borderRadius: '14px',
            color: goalInput ? '#1C1C1E' : '#636366',
            fontSize: '16px',
            fontWeight: '600',
            cursor: goalInput ? 'pointer' : 'default',
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );

  // Goal Refine Screen
  const GoalRefineScreen = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <StepIndicator current={2} total={5} />

      <h1 style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '700', margin: '0 0 8px 0' }}>
        Let's make it specific
      </h1>
      <p style={{ color: '#A1A1A6', fontSize: '14px', margin: '0 0 24px 0' }}>
        Your goal: "{goalInput}"
      </p>

      <div style={{ marginBottom: '20px' }}>
        <p style={{ color: '#F5F5F5', fontSize: '14px', margin: '0 0 8px 0' }}>
          What does success look like? Be specific.
        </p>
        <input
          value={specificGoal}
          onChange={(e) => setSpecificGoal(e.target.value)}
          placeholder="Lose 10kg / Run 5km / Sleep 7hrs nightly"
          style={{
            width: '100%',
            padding: '16px',
            backgroundColor: '#2C2C2E',
            border: '1px solid #3A3A3C',
            borderRadius: '12px',
            color: '#F5F5F5',
            fontSize: '16px',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <p style={{ color: '#F5F5F5', fontSize: '14px', margin: '0 0 8px 0' }}>
          How will you measure it?
        </p>
        <input
          value={measureGoal}
          onChange={(e) => setMeasureGoal(e.target.value)}
          placeholder="Weekly weigh-in / Track with app"
          style={{
            width: '100%',
            padding: '16px',
            backgroundColor: '#2C2C2E',
            border: '1px solid #3A3A3C',
            borderRadius: '12px',
            color: '#F5F5F5',
            fontSize: '16px',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <p style={{ color: '#F5F5F5', fontSize: '14px', margin: '0 0 8px 0' }}>
          By when?
        </p>
        <button
          style={{
            width: '100%',
            padding: '16px',
            backgroundColor: '#2C2C2E',
            border: '1px solid #3A3A3C',
            borderRadius: '12px',
            color: '#A1A1A6',
            fontSize: '16px',
            textAlign: 'left',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span>📅</span> March 31, 2026
        </button>
      </div>

      <div style={{ marginTop: 'auto', paddingBottom: '20px' }}>
        <button
          onClick={nextStep}
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: '#F5A623',
            border: 'none',
            borderRadius: '14px',
            color: '#1C1C1E',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );

  // Goal Preview Screen
  const GoalPreviewScreen = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <StepIndicator current={3} total={5} />

      <h1 style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '700', margin: '0 0 24px 0' }}>
        Your Harvard-Style Goal
      </h1>

      <div style={{
        backgroundColor: '#2C2C2E',
        borderRadius: '20px',
        padding: '24px',
        border: '1px solid #F5A623',
        marginBottom: '24px',
      }}>
        <p style={{ color: '#F5F5F5', fontSize: '18px', lineHeight: '1.6', margin: '0 0 24px 0' }}>
          "By <span style={{ color: '#F5A623' }}>March 31, 2026</span>, I will <span style={{ color: '#F5A623' }}>lose 10kg</span> by exercising 4x per week and tracking my weight every Sunday."
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {['Specific', 'Measurable', 'Time-bound'].map((check, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '24px',
                height: '24px',
                backgroundColor: '#7CB342',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <span style={{ color: '#FFF', fontSize: '12px', fontWeight: 'bold' }}>✓</span>
              </div>
              <span style={{ color: '#A1A1A6', fontSize: '14px' }}>{check}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingBottom: '20px' }}>
        <button
          onClick={nextStep}
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: '#F5A623',
            border: 'none',
            borderRadius: '14px',
            color: '#1C1C1E',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            marginBottom: '12px',
          }}
        >
          Looks Good
        </button>
        <button
          onClick={prevStep}
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: 'transparent',
            border: '1px solid #3A3A3C',
            borderRadius: '14px',
            color: '#A1A1A6',
            fontSize: '16px',
            cursor: 'pointer',
          }}
        >
          Edit Goal
        </button>
      </div>
    </div>
  );

  // Process Tasks Screen
  const ProcessTasksScreen = () => {
    const tasks = [
      { text: 'Exercise 30 min', freq: 'Daily' },
      { text: 'Log meals', freq: 'Daily' },
      { text: 'Weigh-in', freq: 'Weekly' },
      { text: 'Meal prep', freq: 'Weekly' },
      { text: 'Review progress', freq: 'Weekly' },
    ];

    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <StepIndicator current={4} total={5} />

        <h1 style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '700', margin: '0 0 8px 0' }}>
          Daily & Weekly Actions
        </h1>
        <p style={{ color: '#A1A1A6', fontSize: '14px', margin: '0 0 24px 0' }}>
          You control actions, not outcomes.
        </p>

        <p style={{ color: '#636366', fontSize: '12px', fontWeight: '600', margin: '0 0 12px 0' }}>
          SUGGESTED TASKS
        </p>

        {tasks.map((task, i) => (
          <div
            key={i}
            onClick={() => toggleTask(i)}
            style={{
              backgroundColor: '#2C2C2E',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '8px',
              border: selectedTasks.includes(i) ? '1px solid #F5A623' : '1px solid #3A3A3C',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
            }}
          >
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '6px',
              border: selectedTasks.includes(i) ? 'none' : '2px solid #636366',
              backgroundColor: selectedTasks.includes(i) ? '#F5A623' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {selectedTasks.includes(i) && (
                <span style={{ color: '#1C1C1E', fontSize: '14px', fontWeight: 'bold' }}>✓</span>
              )}
            </div>
            <span style={{ color: '#F5F5F5', fontSize: '16px', flex: 1 }}>{task.text}</span>
            <span style={{ 
              color: task.freq === 'Daily' ? '#F5A623' : '#4ECDC4', 
              fontSize: '12px',
              backgroundColor: task.freq === 'Daily' ? 'rgba(245,166,35,0.1)' : 'rgba(78,205,196,0.1)',
              padding: '4px 8px',
              borderRadius: '6px',
            }}>
              {task.freq}
            </span>
          </div>
        ))}

        <button
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: 'transparent',
            border: '2px dashed #3A3A3C',
            borderRadius: '12px',
            color: '#636366',
            fontSize: '14px',
            cursor: 'pointer',
            marginTop: '8px',
          }}
        >
          + Add Custom Task
        </button>

        <div style={{ marginTop: 'auto', paddingBottom: '20px' }}>
          <button
            onClick={nextStep}
            style={{
              width: '100%',
              padding: '18px',
              backgroundColor: '#F5A623',
              border: 'none',
              borderRadius: '14px',
              color: '#1C1C1E',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Continue
          </button>
        </div>
      </div>
    );
  };

  // If-Then Rules Screen
  const IfThenRulesScreen = () => {
    const rules = [
      { if: 'I feel unmotivated', then: "I'll exercise for just 5 minutes" },
      { if: 'I miss a day', then: "I'll resume immediately, no guilt" },
      { if: "I'm traveling", then: "I'll do bodyweight exercises" },
      { if: 'I feel hungry', then: "I'll drink water first" },
    ];

    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <StepIndicator current={5} total={5} />

        <h1 style={{ color: '#F5F5F5', fontSize: '24px', fontWeight: '700', margin: '0 0 8px 0' }}>
          Plan for Obstacles
        </h1>
        <p style={{ color: '#A1A1A6', fontSize: '14px', margin: '0 0 24px 0' }}>
          Pre-decide what you'll do when things get hard.
        </p>

        <p style={{ color: '#636366', fontSize: '12px', fontWeight: '600', margin: '0 0 12px 0' }}>
          SELECT YOUR IF-THEN RULES
        </p>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {rules.map((rule, i) => (
            <div
              key={i}
              onClick={() => toggleRule(i)}
              style={{
                backgroundColor: '#2C2C2E',
                borderRadius: '16px',
                padding: '16px',
                marginBottom: '12px',
                border: selectedRules.includes(i) ? '1px solid #F5A623' : '1px solid #3A3A3C',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  border: selectedRules.includes(i) ? 'none' : '2px solid #636366',
                  backgroundColor: selectedRules.includes(i) ? '#F5A623' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '2px',
                }}>
                  {selectedRules.includes(i) && (
                    <span style={{ color: '#1C1C1E', fontSize: '14px', fontWeight: 'bold' }}>✓</span>
                  )}
                </div>
                <div>
                  <p style={{ color: '#F5A623', fontSize: '14px', fontWeight: '600', margin: '0 0 4px 0' }}>
                    IF {rule.if}
                  </p>
                  <p style={{ color: '#F5F5F5', fontSize: '14px', margin: 0 }}>
                    THEN {rule.then}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <button
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: 'transparent',
              border: '2px dashed #3A3A3C',
              borderRadius: '12px',
              color: '#636366',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            + Create Custom Rule
          </button>
        </div>

        <div style={{ paddingTop: '16px', paddingBottom: '20px' }}>
          <button
            onClick={nextStep}
            style={{
              width: '100%',
              padding: '18px',
              backgroundColor: '#F5A623',
              border: 'none',
              borderRadius: '14px',
              color: '#1C1C1E',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Complete Setup
          </button>
        </div>
      </div>
    );
  };

  // Complete Screen
  const CompleteScreen = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
      <div style={{
        width: '120px',
        height: '120px',
        backgroundColor: '#7CB342',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '32px',
        boxShadow: '0 20px 40px rgba(124, 179, 66, 0.3)',
      }}>
        <span style={{ fontSize: '56px' }}>✓</span>
      </div>

      <h1 style={{ color: '#F5F5F5', fontSize: '28px', fontWeight: '700', margin: '0 0 12px 0' }}>
        You're All Set!
      </h1>
      
      <p style={{ color: '#A1A1A6', fontSize: '16px', margin: '0 0 32px 0', lineHeight: '1.6' }}>
        Your first goal is ready.<br/>
        The system is in place.
      </p>

      <div style={{
        backgroundColor: '#2C2C2E',
        borderRadius: '16px',
        padding: '20px',
        marginBottom: '32px',
        width: '100%',
        border: '1px solid #3A3A3C',
      }}>
        <p style={{ color: '#636366', fontSize: '12px', margin: '0 0 8px 0' }}>YOUR GOAL</p>
        <p style={{ color: '#F5F5F5', fontSize: '16px', margin: '0 0 16px 0' }}>
          🏃 Lose 10kg
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <p style={{ color: '#636366', fontSize: '12px', margin: '0 0 4px 0' }}>Tasks</p>
            <p style={{ color: '#F5A623', fontSize: '18px', fontWeight: '600', margin: 0 }}>
              {selectedTasks.length}
            </p>
          </div>
          <div>
            <p style={{ color: '#636366', fontSize: '12px', margin: '0 0 4px 0' }}>If-Then Rules</p>
            <p style={{ color: '#4ECDC4', fontSize: '18px', fontWeight: '600', margin: 0 }}>
              {selectedRules.length}
            </p>
          </div>
          <div>
            <p style={{ color: '#636366', fontSize: '12px', margin: '0 0 4px 0' }}>Days</p>
            <p style={{ color: '#F5F5F5', fontSize: '18px', fontWeight: '600', margin: 0 }}>90</p>
          </div>
        </div>
      </div>

      <button
        onClick={() => setCurrentStep(0)}
        style={{
          width: '100%',
          padding: '18px',
          backgroundColor: '#F5A623',
          border: 'none',
          borderRadius: '14px',
          color: '#1C1C1E',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer',
        }}
      >
        Go to Dashboard
      </button>
    </div>
  );

  // Screen Router
  const renderScreen = () => {
    switch(steps[currentStep]) {
      case 'welcome': return <WelcomeScreen />;
      case 'framework': return <FrameworkScreen />;
      case 'promise': return <PromiseScreen />;
      case 'commitment': return <CommitmentScreen />;
      case 'goalInput': return <GoalInputScreen />;
      case 'goalRefine': return <GoalRefineScreen />;
      case 'goalPreview': return <GoalPreviewScreen />;
      case 'processTasks': return <ProcessTasksScreen />;
      case 'ifThenRules': return <IfThenRulesScreen />;
      case 'complete': return <CompleteScreen />;
      default: return <WelcomeScreen />;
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
          BluePrint - Onboarding Flow
        </h1>
        <p style={{ 
          color: '#636366', 
          textAlign: 'center', 
          marginBottom: '32px',
          fontSize: '14px',
        }}>
          Step {currentStep + 1} of {steps.length} • Click through to explore
        </p>
        
        <PhoneFrame>
          {renderScreen()}
        </PhoneFrame>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '8px', 
          marginTop: '24px',
          flexWrap: 'wrap',
          maxWidth: '375px',
          margin: '24px auto 0',
        }}>
          {steps.map((step, i) => (
            <button
              key={step}
              onClick={() => setCurrentStep(i)}
              style={{
                padding: '6px 12px',
                backgroundColor: currentStep === i ? '#F5A623' : '#2C2C2E',
                border: 'none',
                borderRadius: '6px',
                color: currentStep === i ? '#1C1C1E' : '#636366',
                fontSize: '10px',
                cursor: 'pointer',
                textTransform: 'capitalize',
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BluePrintOnboardingMockup;
