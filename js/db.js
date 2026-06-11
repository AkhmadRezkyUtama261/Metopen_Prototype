// Local Database Manager using localStorage

const DB_PREFIX = "metopen_run_";

const DB_KEYS = {
    USERS: DB_PREFIX + "users",
    SCHEDULES: DB_PREFIX + "schedules",
    ACTIVITIES: DB_PREFIX + "activities",
    REMINDERS: DB_PREFIX + "reminders",
    SESSION: DB_PREFIX + "current_session"
};

// Initial Seed Data to match the screenshots exactly on first load
const INITIAL_USERS = [
    {
        username: "akhmad",
        password: "password",
        name: "Akhmad Rezky Utama",
        email: "akhmad@metopen.com",
        role: "user"
    },
    {
        username: "admin",
        password: "admin",
        name: "Administrator Metopen",
        email: "admin@metopen.com",
        role: "admin"
    }
];

const INITIAL_SCHEDULES = [
    {
        id: 1,
        tanggal: "Senin, 02 Juni 2026",
        waktu: "06:00",
        jenis_latihan: "Easy Run",
        target: "5 KM"
    },
    {
        id: 2,
        tanggal: "Rabu, 04 Juni 2026",
        waktu: "17:00",
        jenis_latihan: "Interval Run",
        target: "8 KM"
    },
    {
        id: 3,
        tanggal: "Minggu, 08 Juni 2026",
        waktu: "06:30",
        jenis_latihan: "Long Run",
        target: "15 KM"
    }
];

const INITIAL_ACTIVITIES = [
    // This week's runs (shown in Screenshot table)
    {
        id: 1,
        tanggal: "02 Juni 2026",
        aktivitas: "Easy Run",
        jarak: 5,
        durasi: 35, // 35 minutes
        pace: "7:00/km"
    },
    {
        id: 2,
        tanggal: "04 Juni 2026",
        aktivitas: "Interval Run",
        jarak: 8,
        durasi: 50, // 50 minutes
        pace: "6:10/km"
    },
    {
        id: 3,
        tanggal: "08 Juni 2026",
        aktivitas: "Long Run",
        jarak: 15,
        durasi: 105, // 1 hour 45 mins
        pace: "7:20/km"
    },
    // Extra runs to make "5 Session" and "32 KM" total distance for this week
    {
        id: 4,
        tanggal: "03 Juni 2026",
        aktivitas: "Recovery Run",
        jarak: 2,
        durasi: 15,
        pace: "7:30/km"
    },
    {
        id: 5,
        tanggal: "06 Juni 2026",
        aktivitas: "Warm Up",
        jarak: 2,
        durasi: 15,
        pace: "7:30/km"
    },
    // Older runs in June 2026 to make "124 KM" monthly total (124 - 32 = 92 KM)
    {
        id: 6,
        tanggal: "01 Juni 2026",
        aktivitas: "Long Run",
        jarak: 12,
        durasi: 80,
        pace: "6:40/km"
    },
    {
        id: 7,
        tanggal: "05 Juni 2026",
        aktivitas: "Tempo Run",
        jarak: 15,
        durasi: 95,
        pace: "6:20/km"
    },
    {
        id: 8,
        tanggal: "07 Juni 2026",
        aktivitas: "Easy Run",
        jarak: 15,
        durasi: 100,
        pace: "6:40/km"
    },
    {
        id: 9,
        tanggal: "09 Juni 2026",
        aktivitas: "Interval Run",
        jarak: 20,
        durasi: 130,
        pace: "6:30/km"
    },
    {
        id: 10,
        tanggal: "10 Juni 2026",
        aktivitas: "Long Run",
        jarak: 20,
        durasi: 130,
        pace: "6:30/km"
    },
    {
        id: 11,
        tanggal: "11 Juni 2026",
        aktivitas: "Tempo Run",
        jarak: 10,
        durasi: 65,
        pace: "6:30/km"
    }
];

const INITIAL_REMINDERS = [
    {
        id: 1,
        jenis_latihan: "Easy Run",
        hari_waktu: "Senin, 06:00 WIB",
        colorClass: "blue"
    },
    {
        id: 2,
        jenis_latihan: "Interval Run",
        hari_waktu: "Rabu, 17:00 WIB",
        colorClass: "green"
    }
];

// Initialize database if empty
function initDatabase() {
    if (!localStorage.getItem(DB_KEYS.USERS)) {
        localStorage.setItem(DB_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(DB_KEYS.SCHEDULES)) {
        localStorage.setItem(DB_KEYS.SCHEDULES, JSON.stringify(INITIAL_SCHEDULES));
    }
    if (!localStorage.getItem(DB_KEYS.ACTIVITIES)) {
        localStorage.setItem(DB_KEYS.ACTIVITIES, JSON.stringify(INITIAL_ACTIVITIES));
    }
    if (!localStorage.getItem(DB_KEYS.REMINDERS)) {
        localStorage.setItem(DB_KEYS.REMINDERS, JSON.stringify(INITIAL_REMINDERS));
    }
}

// User Database Methods
const DB = {
    users: {
        getAll: () => JSON.parse(localStorage.getItem(DB_KEYS.USERS)) || [],
        register: (username, password, name, email) => {
            const users = DB.users.getAll();
            if (users.find(u => u.username.toLowerCase() === username.toLowerCase())) {
                return { success: false, message: "Username sudah terdaftar!" };
            }
            const newUser = { username, password, name, email, role: "user" };
            users.push(newUser);
            localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
            return { success: true, user: newUser };
        },
        authenticate: (username, password) => {
            const users = DB.users.getAll();
            const user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
            if (user) {
                // Set current session
                localStorage.setItem(DB_KEYS.SESSION, JSON.stringify(user));
                return { success: true, user };
            }
            return { success: false, message: "Username atau password salah!" };
        },
        getCurrentSession: () => JSON.parse(localStorage.getItem(DB_KEYS.SESSION)) || null,
        logout: () => {
            localStorage.removeItem(DB_KEYS.SESSION);
        }
    },
    
    schedules: {
        getAll: () => JSON.parse(localStorage.getItem(DB_KEYS.SCHEDULES)) || [],
        add: (tanggal, waktu, jenis_latihan, target) => {
            const schedules = DB.schedules.getAll();
            const newSchedule = {
                id: Date.now(),
                tanggal,
                waktu,
                jenis_latihan,
                target
            };
            schedules.push(newSchedule);
            localStorage.setItem(DB_KEYS.SCHEDULES, JSON.stringify(schedules));
            return newSchedule;
        },
        delete: (id) => {
            let schedules = DB.schedules.getAll();
            schedules = schedules.filter(s => s.id !== parseInt(id));
            localStorage.setItem(DB_KEYS.SCHEDULES, JSON.stringify(schedules));
            return true;
        }
    },

    activities: {
        getAll: () => JSON.parse(localStorage.getItem(DB_KEYS.ACTIVITIES)) || [],
        add: (tanggal, aktivitas, jarak, durasi, pace) => {
            const activities = DB.activities.getAll();
            const newActivity = {
                id: Date.now(),
                tanggal,
                aktivitas,
                jarak: parseFloat(jarak),
                durasi: parseInt(durasi),
                pace
            };
            activities.unshift(newActivity); // Add to the top of list
            localStorage.setItem(DB_KEYS.ACTIVITIES, JSON.stringify(activities));
            return newActivity;
        },
        delete: (id) => {
            let activities = DB.activities.getAll();
            activities = activities.filter(a => a.id !== parseInt(id));
            localStorage.setItem(DB_KEYS.ACTIVITIES, JSON.stringify(activities));
            return true;
        }
    },

    reminders: {
        getAll: () => JSON.parse(localStorage.getItem(DB_KEYS.REMINDERS)) || [],
        add: (jenis_latihan, hari_waktu) => {
            const reminders = DB.reminders.getAll();
            const colorClasses = ["blue", "green", "purple"];
            const randomColor = colorClasses[reminders.length % colorClasses.length];
            const newReminder = {
                id: Date.now(),
                jenis_latihan,
                hari_waktu,
                colorClass: randomColor
            };
            reminders.push(newReminder);
            localStorage.setItem(DB_KEYS.REMINDERS, JSON.stringify(reminders));
            return newReminder;
        },
        delete: (id) => {
            let reminders = DB.reminders.getAll();
            reminders = reminders.filter(r => r.id !== parseInt(id));
            localStorage.setItem(DB_KEYS.REMINDERS, JSON.stringify(reminders));
            return true;
        }
    }
};

// Auto run DB initialization
initDatabase();
window.DB = DB; // expose globally for debugging and app.js access
