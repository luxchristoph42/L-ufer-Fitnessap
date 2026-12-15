// Aktueller Zustand der App
let state = {
    userName: 'Alex',
    focus: 'Stabilisation',
    time: '20',
    injury: 'Achillessehne',
    completedWorkouts: 1,
    weeklyGoal: 2,
    totalMinutes: 20
};

// Übungs-Datenbank passend zu Verletzung / Prävention
const injuryExercises = {
    'Achillessehne': {
        tip: 'Fokus auf langsame, exzentrische Belastung (3 Sekunden absenken) zur Stärkung der Sehnenstruktur.',
        exercises: [
            { name: 'Exzentrisches Wadenheben an der Stufe', sets: '3 Sätze × 12 Wdh. (langsam absenken)' },
            { name: 'Isometrischer Waden-Hold (gebeugtes Knie)', sets: '3 × 30 Sek. pro Seite' },
            { name: 'Einbein-Balance auf weichem Untergrund', sets: '2 × 45 Sek. pro Seite' }
        ]
    },
    'Shin Splints (Schienbein)': {
        tip: 'Stärkung der vorderen Schienbeinmuskulatur (Tibialis) und Kontrolle der Fußaufsatz-Stabilität.',
        exercises: [
            { name: 'Tibialis Raises (Zehenheben an der Wand)', sets: '3 Sätze × 15 Wdh.' },
            { name: 'Fersengang (kontrolliert & aufrecht)', sets: '3 × 20 Meter' },
            { name: 'Soleus-Wadenheben im Sitzen', sets: '3 Sätze × 15 Wdh.' }
        ]
    },
    'Läuferknie': {
        tip: 'Kräftigung der Hüftabduktoren und kontrollierte Knieachse, um Druck von der Kniescheibe zu nehmen.',
        exercises: [
            { name: 'Bulgarian Split Squats (kontrolliert)', sets: '3 Sätze × 8 Wdh. pro Bein' },
            { name: 'Side-Lying Hip Abduction (Hüftheben seitlich)', sets: '3 Sätze × 15 Wdh.' },
            { name: 'Step-Downs von einer kleinen Stufe', sets: '3 Sätze × 10 Wdh. pro Seite' }
        ]
    },
    'Plantarfaszie (Fußsohle)': {
        tip: 'Gezielte Kräftigung der kurzen Fußmuskulatur und sanfte Dehnung unter Last.',
        exercises: [
            { name: 'Wadenheben mit eingerolltem Handtuch unter den Zehen', sets: '3 Sätze × 12 Wdh.' },
            { name: 'Short-Foot-Übung (Fußgewölbe aktiv anspannen)', sets: '3 × 10 Wdh. (je 5 Sek. halten)' },
            { name: 'Fußsohlen-Mobilisation mit Ball', sets: '2 Min. pro Fuß' }
        ]
    },
    'Hüfte & Gesäß': {
        tip: 'Aktivierung des Gluteus Medius für ein stabiles Becken in der Abdruckphase.',
        exercises: [
            { name: 'Single-Leg Glute Bridge', sets: '3 Sätze × 12 Wdh. pro Seite' },
            { name: 'Clamshells (Muschel-Übung)', sets: '3 Sätze × 15 Wdh.' },
            { name: 'Hip Airplane (Hüftrotation im Einbeinstand)', sets: '2 Sätze × 6 Wdh. pro Seite' }
        ]
    },
    'Keine Beschwerden': {
        tip: 'Präventives Ganzkörper-Programm für mehr Laufökonomie und Verletzungsresistenz.',
        exercises: [
            { name: 'Ausfallschritte nach hinten mit Kniehub', sets: '3 Sätze × 10 Wdh. pro Seite' },
            { name: 'Einbeiniges Kreuzheben (Romanian Deadlift)', sets: '3 Sätze × 10 Wdh. pro Seite' },
            { name: 'Unterarmstütz (Plank) mit Beinheben', sets: '3 × 40 Sekunden' }
        ]
    }
};

// Login & Logout
function handleLogin(event) {
    event.preventDefault();
    const nameInput = document.getElementById('login-name').value.trim();
    if (nameInput) {
        state.userName = nameInput;
    }
    document.getElementById('user-greeting').innerText = `Hallo, ${state.userName}`;
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('app-screen').classList.remove('hidden');
    updateDashboardUI();
}

function handleLogout() {
    document.getElementById('app-screen').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
}

// Auswahl-Buttons steuern
function selectOption(category, value, btnElement) {
    state[category] = value;

    const parent = btnElement.parentElement;
    const buttons = parent.querySelectorAll('.option-btn');
    buttons.forEach(b => b.classList.remove('active-btn'));

    btnElement.classList.add('active-btn');

    document.getElementById('stat-focus').innerText = state.focus;
    document.getElementById('stat-injury').innerText = state.injury;
}

// Dashboard-Fortschritt aktualisieren
function updateDashboardUI() {
    document.getElementById('completed-count').innerText = state.completedWorkouts;
    document.getElementById('total-minutes').innerText = state.totalMinutes;

    const percentage = Math.min((state.completedWorkouts / state.weeklyGoal) * 100, 100);
    document.getElementById('progress-bar').style.width = `${percentage}%`;

    const badge = document.getElementById('goal-badge');
    if (state.completedWorkouts >= state.weeklyGoal) {
        badge.innerText = '🎉 Wochenziel erreicht!';
        badge.classList.remove('bg-cafe-sand', 'text-cafe-espresso');
        badge.classList.add('bg-cafe-matcha', 'text-white');
    } else {
        const remaining = state.weeklyGoal - state.completedWorkouts;
        badge.innerText = `Noch ${remaining} Einheit bis zum Ziel`;
    }
}

// Workout Modal öffnen
function startWorkout() {
    document.getElementById('modal-meta').innerText = `${state.time} Min • Fokus: ${state.focus}`;
    document.getElementById('modal-title').innerText = state.injury === 'Keine Beschwerden' 
        ? `Lauf-Kraft: ${state.focus}` 
        : `Fokus: ${state.injury}`;

    const plan = injuryExercises[state.injury] || injuryExercises['Keine Beschwerden'];
    
    document.getElementById('injury-tip-box').innerHTML = `
        <strong class="block text-xs uppercase tracking-wider text-cafe-matcha mb-1">Therapie- & Trainingshinweis</strong>
        ${plan.tip}
    `;

    const listContainer = document.getElementById('exercise-list');
    listContainer.innerHTML = '';

    const allExercises = [
        { name: `Warm-up & Mobilisation (${state.focus})`, sets: '3 Minuten lockeres Aktivieren' },
        ...plan.exercises
    ];

    allExercises.forEach((ex, index) => {
        listContainer.innerHTML += `
            <div class="p-4 rounded-2xl bg-cafe-bg border border-cafe-border flex items-center justify-between">
                <div>
                    <div class="text-xs text-cafe-latte font-medium">Übung ${index + 1}</div>
                    <div class="font-semibold text-sm mt-0.5">${ex.name}</div>
                    <div class="text-xs text-cafe-matcha font-medium mt-1">${ex.sets}</div>
                </div>
                <input type="checkbox" class="w-5 h-5 accent-cafe-matcha rounded cursor-pointer">
            </div>
        `;
    });

    document.getElementById('workout-modal').classList.remove('hidden');
}

function closeWorkoutModal() {
    document.getElementById('workout-modal').classList.add('hidden');
}

// Workout abschließen
function completeWorkout() {
    state.completedWorkouts += 1;
    state.totalMinutes += parseInt(state.time, 10);
    updateDashboardUI();
    closeWorkoutModal();
}
