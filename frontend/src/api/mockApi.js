const INITIAL_TICKETS = [
    {
        id: 1,
        ticket_id: 'TKT-001',
        title: 'Unauthorized Entry at Main Gate',
        description: 'Sensors detected movement in restricted area after midnight.',
        status: 'NEW',
        priority: 1,
        site_name: 'Industrial Park A',
        branch_code: 'IPA-01',
        created_at: new Date(Date.now() - 3600000).toISOString(),
        snapshot: 'https://images.unsplash.com/photo-1557597774-9d2739f05a76?auto=format&fit=crop&q=80&w=800',
        alert_type_detail: { name: 'Intrusion Detection' },
        camera_error_info: 'CAM-04 Security Feed',
        contacts_info: 'Emergency: 911\nSite Manager: +1-555-0199',
    },
    {
        id: 2,
        ticket_id: 'TKT-002',
        title: 'Network Rack Overheating',
        description: 'Temperature in Server Room B exceeds 35°C.',
        status: 'ASSIGNED',
        priority: 2,
        site_name: 'Tech Center South',
        branch_code: 'TCS-04',
        created_at: new Date(Date.now() - 7200000).toISOString(),
        alert_type_detail: { name: 'Hardware Failure' },
        camera_error_info: 'Rack Monitor 12',
        contacts_info: 'IT Desk: Ext 404',
        assigned_to_detail: { username: 'agent_user', name: 'Agent Smith' }
    },
    {
        id: 3,
        ticket_id: 'TKT-003',
        title: 'Routine Patrol Required',
        description: 'Verify all exterior locks in Block 4.',
        status: 'NEW',
        priority: 3,
        site_name: 'Residential Complex Plaza',
        branch_code: 'RCP-09',
        created_at: new Date().toISOString(),
        alert_type_detail: { name: 'Maintenance' },
        camera_error_info: 'N/A',
        contacts_info: 'Concierge: +1-555-0122',
    }
];

const INITIAL_STATS = {
    resolved_today: 5,
    active: 3,
    parked: 1,
    critical: 1,
    total: 12
};

const INITIAL_AGENTS = [
    { id: 101, username: 'agent1', name: 'Agent Smith', is_paused: false, tickets_resolved: 12, tickets_pending: 3, top_alert: 'Intrusion' },
    { id: 102, username: 'agent2', name: 'Agent Sarah', is_paused: true, tickets_resolved: 8, tickets_pending: 5, top_alert: 'Fire' },
    { id: 103, username: 'agent3', name: 'Agent Mike', is_paused: false, tickets_resolved: 15, tickets_pending: 1, top_alert: 'Hardware' }
];

const INITIAL_ANALYTICS = {
    total_month_alerts: 145,
    team_availability: { available: 2, total: 3 },
    trend_data: [
        { date: new Date(Date.now() - 86400000 * 4).toISOString(), count: 12 },
        { date: new Date(Date.now() - 86400000 * 3).toISOString(), count: 18 },
        { date: new Date(Date.now() - 86400000 * 2).toISOString(), count: 15 },
        { date: new Date(Date.now() - 86400000 * 1).toISOString(), count: 22 },
        { date: new Date().toISOString(), count: 10 },
    ],
    agents_info: INITIAL_AGENTS
};

// Helper: Get data from LocalStorage
const getData = (key, initial) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : initial;
};

// Helper: Set data to LocalStorage
const setData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// Initialize Dummy Data
if (!localStorage.getItem('mock_tickets')) {
    setData('mock_tickets', INITIAL_TICKETS);
}
if (!localStorage.getItem('mock_stats')) {
    setData('mock_stats', INITIAL_STATS);
}
if (!localStorage.getItem('mock_agents')) {
    setData('mock_agents', INITIAL_AGENTS);
}
if (!localStorage.getItem('mock_settings')) {
    setData('mock_settings', [{ key: 'auto_assign', value: true }]);
}

export const mockHandlers = {
    // Auth
    'auth/login': (data) => {
        const { username } = data;
        let role = 'MONITORING_AGENT';
        let name = 'Agent Smith';
        
        if (username.toLowerCase().includes('worker')) {
            role = 'CONTRACT_WORKER';
            name = 'Worker Joe';
        } else if (username.toLowerCase().includes('lead') || username.toLowerCase().includes('admin')) {
            role = 'TEAM_LEAD';
            name = 'Lead Sarah';
        }

        return {
            token: 'mock-token-' + Date.now(),
            role: role,
            name: name,
            user_id: 101,
            username: username
        };
    },

    'auth/users': (params) => {
        return getData('mock_agents', INITIAL_AGENTS);
    },

    // Tickets
    'tickets/tickets': (params) => {
        let tickets = getData('mock_tickets', INITIAL_TICKETS);
        
        if (params?.active === 'true') {
            tickets = tickets.filter(t => !['RESOLVED'].includes(t.status));
        }
        if (params?.status) {
            tickets = tickets.filter(t => t.status === params.status);
        }
        if (params?.priority) {
            tickets = tickets.filter(t => t.priority === parseInt(params.priority));
        }

        return tickets;
    },

    'tickets/tickets/stats': () => {
        const tickets = getData('mock_tickets', INITIAL_TICKETS);
        return {
            total: tickets.length,
            active: tickets.filter(t => !['RESOLVED', 'PARKED'].includes(t.status)).length,
            parked: tickets.filter(t => t.status === 'PARKED').length,
            critical: tickets.filter(t => t.priority === 1 && t.status !== 'RESOLVED').length,
            resolved_today: tickets.filter(t => t.status === 'RESOLVED').length + 5, // Offset for demo
        };
    },

    // Ticket Actions
    'tickets/tickets/attend': (id) => {
        let tickets = getData('mock_tickets', INITIAL_TICKETS);
        tickets = tickets.map(t => t.id === parseInt(id) ? { ...t, status: 'IN_PROGRESS' } : t);
        setData('mock_tickets', tickets);
        return { success: true };
    },

    'tickets/tickets/park': (id, data) => {
        let tickets = getData('mock_tickets', INITIAL_TICKETS);
        tickets = tickets.map(t => t.id === parseInt(id) ? { ...t, status: 'PARKED', parked_reason: data.reason } : t);
        setData('mock_tickets', tickets);
        return { success: true };
    },

    'tickets/tickets/unpark': (id) => {
        let tickets = getData('mock_tickets', INITIAL_TICKETS);
        tickets = tickets.map(t => t.id === parseInt(id) ? { ...t, status: 'IN_PROGRESS' } : t);
        setData('mock_tickets', tickets);
        return { success: true };
    },

    'tickets/tickets/resolve': (id, data) => {
        let tickets = getData('mock_tickets', INITIAL_TICKETS);
        const now = new Date().toISOString();
        tickets = tickets.map(t => t.id === parseInt(id) ? { 
            ...t, 
            status: 'RESOLVED', 
            resolved_at: now,
            report: { remarks: data.remarks, action_taken: data.action_taken }
        } : t);
        setData('mock_tickets', tickets);
        return { success: true };
    },

    'tickets/tickets/request_reassignment': (id, data) => {
        let tickets = getData('mock_tickets', INITIAL_TICKETS);
        tickets = tickets.map(t => t.id === parseInt(id) ? { ...t, status: 'NEW', assigned_to_detail: null, reassignment_requested: true, reassignment_reason: data.reason } : t);
        setData('mock_tickets', tickets);
        return { success: true };
    },

    // Pause Log
    'tickets/pause-logs/toggle_pause': () => {
        const isPaused = getData('mock_is_paused', false);
        const newState = !isPaused;
        setData('mock_is_paused', newState);
        return { is_paused: newState };
    },

    // Settings
    'tickets/settings': () => {
        return getData('mock_settings', [{ key: 'auto_assign', value: true }]);
    },

    'tickets/settings/toggle_auto_assign': (data) => {
        const settings = [{ key: 'auto_assign', value: data.value }];
        setData('mock_settings', settings);
        return { success: true };
    },

    // Analytics
    'analytics/summary': () => {
        return {
            ...INITIAL_ANALYTICS,
            agents_info: getData('mock_agents', INITIAL_AGENTS)
        };
    }
};

export const simulateRequest = async (url, method, data) => {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 400));

    // Simple routing logic
    let cleanUrl = url.split('?')[0];
    if (cleanUrl.endsWith('/')) cleanUrl = cleanUrl.slice(0, -1);
    
    // Handle nested IDs like tickets/tickets/1/attend/
    let handler = mockHandlers[cleanUrl];
    let id = null;

    if (!handler) {
        // Try regex for IDs
        const ticketActionMatch = cleanUrl.match(/tickets\/tickets\/(\d+)\/(\w+)/);
        if (ticketActionMatch) {
            const actionUrl = `tickets/tickets/${ticketActionMatch[2]}`; // e.g. tickets/tickets/attend
            handler = mockHandlers[actionUrl];
            id = ticketActionMatch[1];
        }
    }

    if (handler) {
        // Parse params for GET requests
        let params = null;
        if (url.includes('?')) {
            params = Object.fromEntries(new URLSearchParams(url.split('?')[1]));
        }

        try {
            const result = id ? handler(id, data) : handler(data || params);
            return { data: result, status: 200 };
        } catch (err) {
            console.error('Mock API Error:', err);
            throw { response: { data: { error: 'Mock Server Error' }, status: 500 } };
        }
    }

    console.warn(`Mock handler not found for: ${method} ${url}`);
    throw { response: { data: { error: 'Not Found' }, status: 404 } };
};

