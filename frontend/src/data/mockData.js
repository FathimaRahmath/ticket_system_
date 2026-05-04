// ═══════════════════════════════════════════════════════════
// WatchTower — Centralized Mock Data
// All AI detection types, cameras, sites, agents, tickets
// ═══════════════════════════════════════════════════════════

// ── Alert Type → Priority Mapping ─────────────────────────
export const PRIORITY_MAP = {
  'Intrusion Crossing': 1,
  'Unauthorized Tracking': 1,
  'Camera Blackout': 2,
  'Staff Seat Absence': 2,
  'Object Missing': 2,
  'Crowd Detection': 3,
  'Loitering Detection': 3,
  'Staff Presence': 3,
  'Unattended Object': 3,
};

// ── All AI Detection Types ────────────────────────────────
export const ALERT_TYPES = [
  // Security Alerts
  { id: 1, name: 'Camera Blackout', category: 'Security', default_priority: 2, icon: 'video-off' },
  { id: 2, name: 'Intrusion Crossing', category: 'Security', default_priority: 1, icon: 'shield-alert' },
  { id: 3, name: 'Unauthorized Tracking', category: 'Security', default_priority: 1, icon: 'user-x' },
  { id: 4, name: 'Object Missing', category: 'Security', default_priority: 2, icon: 'package-x' },
  { id: 5, name: 'Unattended Object', category: 'Security', default_priority: 3, icon: 'package' },
  // Human Activity Monitoring
  { id: 6, name: 'Crowd Detection', category: 'Human Activity', default_priority: 3, icon: 'users' },
  { id: 7, name: 'Loitering Detection', category: 'Human Activity', default_priority: 3, icon: 'footprints' },
  { id: 8, name: 'Staff Presence', category: 'Human Activity', default_priority: 3, icon: 'user-check' },
  { id: 9, name: 'Staff Seat Absence', category: 'Human Activity', default_priority: 2, icon: 'armchair' },
  { id: 10, name: 'Stay Duration', category: 'Human Activity', default_priority: 3, icon: 'timer' },
  // Analytics-Based Detection
  { id: 11, name: 'Visitor Count (Total)', category: 'Analytics', default_priority: 3, icon: 'bar-chart-3' },
  { id: 12, name: 'Visitor Unique', category: 'Analytics', default_priority: 3, icon: 'fingerprint' },
  { id: 13, name: 'Visitor Repeat', category: 'Analytics', default_priority: 3, icon: 'repeat' },
  { id: 14, name: 'Waiting Time', category: 'Analytics', default_priority: 3, icon: 'clock' },
  { id: 15, name: 'Queue Management', category: 'Analytics', default_priority: 3, icon: 'list-ordered' },
  { id: 16, name: 'Seat Occupancy Time', category: 'Analytics', default_priority: 3, icon: 'sofa' },
  // Advanced AI
  { id: 17, name: 'Face Recognition', category: 'Advanced AI', default_priority: 2, icon: 'scan-face' },
  { id: 18, name: 'Gender Detection', category: 'Advanced AI', default_priority: 3, icon: 'user' },
  { id: 19, name: 'PPE Detection', category: 'Advanced AI', default_priority: 2, icon: 'hard-hat' },
  { id: 20, name: 'Heatmap', category: 'Advanced AI', default_priority: null, icon: 'flame' }, // No tickets for heatmap
];

// ── Camera Sources ────────────────────────────────────────
export const CAMERAS = [
  { id: 1, name: 'CAM-01 Main Entrance', ip_address: '192.168.1.101', location: 'Building A - Ground Floor', channel_number: 1, site_id: 1, is_active: true },
  { id: 2, name: 'CAM-02 Parking Lot A', ip_address: '192.168.1.102', location: 'Building A - External', channel_number: 2, site_id: 1, is_active: true },
  { id: 3, name: 'CAM-03 Server Room', ip_address: '192.168.1.103', location: 'Building B - Basement', channel_number: 3, site_id: 2, is_active: true },
  { id: 4, name: 'CAM-04 Warehouse Gate', ip_address: '192.168.2.101', location: 'Warehouse - Main Gate', channel_number: 1, site_id: 3, is_active: true },
  { id: 5, name: 'CAM-05 Reception Desk', ip_address: '192.168.1.104', location: 'Building A - 1st Floor', channel_number: 4, site_id: 1, is_active: true },
  { id: 6, name: 'CAM-06 Emergency Exit', ip_address: '192.168.1.105', location: 'Building A - Rear', channel_number: 5, site_id: 1, is_active: false },
  { id: 7, name: 'CAM-07 Production Floor', ip_address: '192.168.2.102', location: 'Factory - Main Hall', channel_number: 2, site_id: 3, is_active: true },
  { id: 8, name: 'CAM-08 Staff Cafeteria', ip_address: '192.168.1.106', location: 'Building A - 2nd Floor', channel_number: 6, site_id: 1, is_active: true },
  { id: 9, name: 'CAM-09 Loading Bay', ip_address: '192.168.2.103', location: 'Warehouse - Rear', channel_number: 3, site_id: 3, is_active: true },
  { id: 10, name: 'CAM-10 Executive Suite', ip_address: '192.168.3.101', location: 'Building C - 5th Floor', channel_number: 1, site_id: 4, is_active: true },
  { id: 11, name: 'CAM-11 Retail Floor', ip_address: '192.168.4.101', location: 'Mall Wing - Ground', channel_number: 1, site_id: 5, is_active: true },
  { id: 12, name: 'CAM-12 Perimeter Fence', ip_address: '192.168.2.104', location: 'Campus - North', channel_number: 4, site_id: 2, is_active: true },
];

// ── Sites / Branches ──────────────────────────────────────
export const SITES = [
  { id: 1, name: 'HQ Corporate Center', branch_code: 'HQ-001' },
  { id: 2, name: 'Tech Park Campus', branch_code: 'TPC-002' },
  { id: 3, name: 'Industrial Zone Alpha', branch_code: 'IZA-003' },
  { id: 4, name: 'Executive Tower', branch_code: 'EXT-004' },
  { id: 5, name: 'Metro Mall Complex', branch_code: 'MMC-005' },
];

// ── Agent & Worker Profiles ───────────────────────────────
export const AGENTS = [
  { id: 101, username: 'agent_smith', name: 'Agent Smith', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43210', email: 'smith@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 4).toISOString(), tickets_resolved: 18, tickets_pending: 3, active_ticket_id: null, top_alert: 'Intrusion Crossing' },
  { id: 102, username: 'agent_sarah', name: 'Agent Sarah', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43211', email: 'sarah@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 6).toISOString(), tickets_resolved: 24, tickets_pending: 5, active_ticket_id: null, top_alert: 'Camera Blackout' },
  { id: 103, username: 'agent_mike', name: 'Agent Mike', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43212', email: 'mike@watchtower.io', is_paused: true, login_time: new Date(Date.now() - 3600000 * 2).toISOString(), tickets_resolved: 12, tickets_pending: 1, active_ticket_id: null, top_alert: 'PPE Detection' },
  { id: 104, username: 'agent_priya', name: 'Agent Priya', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43213', email: 'priya@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 5).toISOString(), tickets_resolved: 30, tickets_pending: 7, active_ticket_id: null, top_alert: 'Crowd Detection' },
  { id: 105, username: 'agent_raj', name: 'Agent Raj', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43214', email: 'raj@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 3).toISOString(), tickets_resolved: 15, tickets_pending: 9, active_ticket_id: null, top_alert: 'Object Missing' },
  { id: 106, username: 'agent_lisa', name: 'Agent Lisa', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43215', email: 'lisa@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 7).toISOString(), tickets_resolved: 22, tickets_pending: 2, active_ticket_id: null, top_alert: 'Face Recognition' },
  { id: 107, username: 'agent_tom', name: 'Agent Tom', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43216', email: 'tom@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 1).toISOString(), tickets_resolved: 8, tickets_pending: 4, active_ticket_id: null, top_alert: 'Loitering Detection' },
  { id: 108, username: 'agent_nina', name: 'Agent Nina', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43217', email: 'nina@watchtower.io', is_paused: true, login_time: new Date(Date.now() - 3600000 * 8).toISOString(), tickets_resolved: 27, tickets_pending: 0, active_ticket_id: null, top_alert: 'Staff Seat Absence' },
  { id: 109, username: 'agent_arjun', name: 'Agent Arjun', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43218', email: 'arjun@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 4).toISOString(), tickets_resolved: 19, tickets_pending: 6, active_ticket_id: null, top_alert: 'Unauthorized Tracking' },
  { id: 110, username: 'agent_meera', name: 'Agent Meera', role: 'MONITORING_AGENT', agent_type: 'Monitoring Agent', phone: '+91-98765-43219', email: 'meera@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 3).toISOString(), tickets_resolved: 14, tickets_pending: 8, active_ticket_id: null, top_alert: 'Unattended Object' },
  { id: 201, username: 'worker_joe', name: 'Worker Joe', role: 'CONTRACT_WORKER', agent_type: 'Contract Worker', phone: '+91-98765-43220', email: 'joe@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 2).toISOString(), tickets_resolved: 6, tickets_pending: 2, active_ticket_id: null, top_alert: 'Staff Presence' },
  { id: 202, username: 'worker_dan', name: 'Worker Dan', role: 'CONTRACT_WORKER', agent_type: 'Contract Worker', phone: '+91-98765-43221', email: 'dan@watchtower.io', is_paused: false, login_time: new Date(Date.now() - 3600000 * 5).toISOString(), tickets_resolved: 10, tickets_pending: 3, active_ticket_id: null, top_alert: 'PPE Detection' },
];

// ── Helper: generate ticket timestamps ────────────────────
const ago = (mins) => new Date(Date.now() - mins * 60000).toISOString();

// ── Comprehensive Ticket Data (30+ tickets) ───────────────
export const TICKETS = [
  // Priority 1 — Critical
  { id: 1, ticket_id: 'TKT-001', title: 'Intrusion Detected at Perimeter Fence', description: 'AI detected unauthorized person crossing the perimeter fence boundary at north sector. Motion tracking engaged.', status: 'NEW', priority: 1, alert_type: 'Intrusion Crossing', alert_type_detail: { name: 'Intrusion Crossing', category: 'Security' }, camera_name: 'CAM-12 Perimeter Fence', camera_error_info: 'CAM-12 Perimeter Fence (192.168.2.104)', site_name: 'Tech Park Campus', branch_code: 'TPC-002', created_at: ago(5), contacts_info: 'Police: 100\nSecurity HQ: +91-11-2345-6789\nSite Manager: +91-98765-00001', snapshot: 'https://images.unsplash.com/photo-1557597774-9d2739f05a76?auto=format&fit=crop&q=80&w=800', assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: null },
  { id: 2, ticket_id: 'TKT-002', title: 'Unauthorized Person Tracked in Server Room', description: 'Unregistered individual detected by facial recognition in restricted server room. Access card not matched.', status: 'ASSIGNED', priority: 1, alert_type: 'Unauthorized Tracking', alert_type_detail: { name: 'Unauthorized Tracking', category: 'Security' }, camera_name: 'CAM-03 Server Room', camera_error_info: 'CAM-03 Server Room (192.168.1.103)', site_name: 'Tech Park Campus', branch_code: 'TPC-002', created_at: ago(12), contacts_info: 'IT Security: +91-11-2345-6790\nFloor Manager: +91-98765-00002', snapshot: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800', assigned_to: 101, assigned_to_detail: { username: 'agent_smith', name: 'Agent Smith' }, remarks: [{ text: 'Verifying access logs', time: ago(10), author: 'Agent Smith' }], cooldown_until: null },
  { id: 3, ticket_id: 'TKT-003', title: 'Perimeter Breach at Loading Bay', description: 'Multiple individuals detected crossing restricted boundary near loading bay after hours.', status: 'IN_PROGRESS', priority: 1, alert_type: 'Intrusion Crossing', alert_type_detail: { name: 'Intrusion Crossing', category: 'Security' }, camera_name: 'CAM-09 Loading Bay', camera_error_info: 'CAM-09 Loading Bay (192.168.2.103)', site_name: 'Industrial Zone Alpha', branch_code: 'IZA-003', created_at: ago(8), contacts_info: 'Police: 100\nWarehouse Security: +91-98765-00003', snapshot: null, assigned_to: 102, assigned_to_detail: { username: 'agent_sarah', name: 'Agent Sarah' }, remarks: [{ text: 'Dispatching security team', time: ago(7), author: 'Agent Sarah' }, { text: 'Security on route', time: ago(5), author: 'Agent Sarah' }], cooldown_until: null },

  // Priority 2 — Medium
  { id: 4, ticket_id: 'TKT-004', title: 'Camera Blackout — Emergency Exit', description: 'CAM-06 at emergency exit has gone offline. Signal lost for 3 minutes. Possible tampering or hardware failure.', status: 'NEW', priority: 2, alert_type: 'Camera Blackout', alert_type_detail: { name: 'Camera Blackout', category: 'Security' }, camera_name: 'CAM-06 Emergency Exit', camera_error_info: 'CAM-06 Emergency Exit (192.168.1.105) — OFFLINE', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(3), contacts_info: 'IT Support: Ext 404\nFacilities: +91-98765-00004', snapshot: null, assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: null },
  { id: 5, ticket_id: 'TKT-005', title: 'Staff Seat Absence — Reception Desk', description: 'No staff presence detected at reception desk for over 15 minutes during business hours.', status: 'ASSIGNED', priority: 2, alert_type: 'Staff Seat Absence', alert_type_detail: { name: 'Staff Seat Absence', category: 'Human Activity' }, camera_name: 'CAM-05 Reception Desk', camera_error_info: 'CAM-05 Reception Desk (192.168.1.104)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(20), contacts_info: 'HR Manager: +91-98765-00005', snapshot: null, assigned_to: 104, assigned_to_detail: { username: 'agent_priya', name: 'Agent Priya' }, remarks: [{ text: 'Checking with HR about schedule', time: ago(18), author: 'Agent Priya' }], cooldown_until: null },
  { id: 6, ticket_id: 'TKT-006', title: 'Object Missing — Warehouse Equipment', description: 'AI detected movement of tracked equipment from designated zone. Inventory mismatch alert triggered.', status: 'NEW', priority: 2, alert_type: 'Object Missing', alert_type_detail: { name: 'Object Missing', category: 'Security' }, camera_name: 'CAM-04 Warehouse Gate', camera_error_info: 'CAM-04 Warehouse Gate (192.168.2.101)', site_name: 'Industrial Zone Alpha', branch_code: 'IZA-003', created_at: ago(15), contacts_info: 'Warehouse Manager: +91-98765-00006\nSecurity: +91-98765-00007', snapshot: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800', assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: null },
  { id: 7, ticket_id: 'TKT-007', title: 'PPE Violation — Production Floor', description: 'Workers without proper PPE (helmets, safety vests) detected on production floor. 3 violations identified.', status: 'ASSIGNED', priority: 2, alert_type: 'PPE Detection', alert_type_detail: { name: 'PPE Detection', category: 'Advanced AI' }, camera_name: 'CAM-07 Production Floor', camera_error_info: 'CAM-07 Production Floor (192.168.2.102)', site_name: 'Industrial Zone Alpha', branch_code: 'IZA-003', created_at: ago(25), contacts_info: 'Safety Officer: +91-98765-00008\nShift Supervisor: +91-98765-00009', snapshot: null, assigned_to: 105, assigned_to_detail: { username: 'agent_raj', name: 'Agent Raj' }, remarks: [{ text: 'Notifying safety officer', time: ago(23), author: 'Agent Raj' }], cooldown_until: null },
  { id: 8, ticket_id: 'TKT-008', title: 'Camera Feed Lost — Main Entrance', description: 'Intermittent signal loss on CAM-01. Feed dropping every 30 seconds. Network issue suspected.', status: 'IN_PROGRESS', priority: 2, alert_type: 'Camera Blackout', alert_type_detail: { name: 'Camera Blackout', category: 'Security' }, camera_name: 'CAM-01 Main Entrance', camera_error_info: 'CAM-01 Main Entrance (192.168.1.101) — INTERMITTENT', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(30), contacts_info: 'IT Network: Ext 302', snapshot: null, assigned_to: 106, assigned_to_detail: { username: 'agent_lisa', name: 'Agent Lisa' }, remarks: [{ text: 'IT team investigating network switch', time: ago(28), author: 'Agent Lisa' }, { text: 'Switch port reset attempted', time: ago(20), author: 'Agent Lisa' }], cooldown_until: null },

  // Priority 3 — Normal
  { id: 9, ticket_id: 'TKT-009', title: 'Crowd Detected — Retail Floor', description: 'Crowd density exceeds 80% capacity threshold. 45+ people detected in zone.', status: 'ASSIGNED', priority: 3, alert_type: 'Crowd Detection', alert_type_detail: { name: 'Crowd Detection', category: 'Human Activity' }, camera_name: 'CAM-11 Retail Floor', camera_error_info: 'CAM-11 Retail Floor (192.168.4.101)', site_name: 'Metro Mall Complex', branch_code: 'MMC-005', created_at: ago(10), contacts_info: 'Mall Security: +91-98765-00010', snapshot: null, assigned_to: 107, assigned_to_detail: { username: 'agent_tom', name: 'Agent Tom' }, remarks: [], cooldown_until: null },
  { id: 10, ticket_id: 'TKT-010', title: 'Loitering Detected — Parking Lot', description: 'Individual loitering near parked vehicles in Lot A for over 20 minutes. Suspicious behavior flagged.', status: 'NEW', priority: 3, alert_type: 'Loitering Detection', alert_type_detail: { name: 'Loitering Detection', category: 'Human Activity' }, camera_name: 'CAM-02 Parking Lot A', camera_error_info: 'CAM-02 Parking Lot A (192.168.1.102)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(7), contacts_info: 'Parking Security: +91-98765-00011', snapshot: 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&q=80&w=800', assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: null },
  { id: 11, ticket_id: 'TKT-011', title: 'Staff Presence Confirmed — Cafeteria', description: 'Staff presence logged at cafeteria during designated break period. Normal activity pattern.', status: 'RESOLVED', priority: 3, alert_type: 'Staff Presence', alert_type_detail: { name: 'Staff Presence', category: 'Human Activity' }, camera_name: 'CAM-08 Staff Cafeteria', camera_error_info: 'CAM-08 Staff Cafeteria (192.168.1.106)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(60), contacts_info: 'HR: +91-98765-00012', snapshot: null, assigned_to: 104, assigned_to_detail: { username: 'agent_priya', name: 'Agent Priya' }, resolved_at: ago(45), report: { remarks: 'Normal scheduled break', action_taken: 'No action required' }, remarks: [{ text: 'Verified staff schedule', time: ago(55), author: 'Agent Priya' }], cooldown_until: null },
  { id: 12, ticket_id: 'TKT-012', title: 'Unattended Bag — Main Entrance', description: 'Unattended bag detected near entrance for over 10 minutes. No owner identified in vicinity.', status: 'PARKED', priority: 3, alert_type: 'Unattended Object', alert_type_detail: { name: 'Unattended Object', category: 'Security' }, camera_name: 'CAM-01 Main Entrance', camera_error_info: 'CAM-01 Main Entrance (192.168.1.101)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(40), contacts_info: 'Security: +91-98765-00013\nBomb Squad: 101', snapshot: null, assigned_to: 109, assigned_to_detail: { username: 'agent_arjun', name: 'Agent Arjun' }, parked_reason: 'Called bomb disposal unit, awaiting arrival', remarks: [{ text: 'Area cordoned off', time: ago(38), author: 'Agent Arjun' }, { text: 'Bomb squad notified', time: ago(35), author: 'Agent Arjun' }], cooldown_until: null },

  // Additional diversity tickets
  { id: 13, ticket_id: 'TKT-013', title: 'Face Not Recognized — Executive Suite', description: 'Unknown individual detected in executive floor. No match in employee database. Access point shared entry.', status: 'NEW', priority: 2, alert_type: 'Face Recognition', alert_type_detail: { name: 'Face Recognition', category: 'Advanced AI' }, camera_name: 'CAM-10 Executive Suite', camera_error_info: 'CAM-10 Executive Suite (192.168.3.101)', site_name: 'Executive Tower', branch_code: 'EXT-004', created_at: ago(2), contacts_info: 'Executive Security: +91-98765-00014', snapshot: null, assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: null },
  { id: 14, ticket_id: 'TKT-014', title: 'Staff Seat Absence — Control Room', description: 'No operator detected at monitoring station for 8 minutes during active shift.', status: 'ASSIGNED', priority: 2, alert_type: 'Staff Seat Absence', alert_type_detail: { name: 'Staff Seat Absence', category: 'Human Activity' }, camera_name: 'CAM-03 Server Room', camera_error_info: 'CAM-03 Server Room (192.168.1.103)', site_name: 'Tech Park Campus', branch_code: 'TPC-002', created_at: ago(18), contacts_info: 'Shift Lead: +91-98765-00015', snapshot: null, assigned_to: 102, assigned_to_detail: { username: 'agent_sarah', name: 'Agent Sarah' }, remarks: [{ text: 'Trying to reach operator', time: ago(16), author: 'Agent Sarah' }], cooldown_until: null },
  { id: 15, ticket_id: 'TKT-015', title: 'Crowd Surge — Mall Entrance', description: 'Sudden increase in crowd density at mall entrance. Queue building up beyond safe threshold.', status: 'IN_PROGRESS', priority: 3, alert_type: 'Crowd Detection', alert_type_detail: { name: 'Crowd Detection', category: 'Human Activity' }, camera_name: 'CAM-11 Retail Floor', camera_error_info: 'CAM-11 Retail Floor (192.168.4.101)', site_name: 'Metro Mall Complex', branch_code: 'MMC-005', created_at: ago(6), contacts_info: 'Mall Operations: +91-98765-00016', snapshot: null, assigned_to: 110, assigned_to_detail: { username: 'agent_meera', name: 'Agent Meera' }, remarks: [{ text: 'Crowd control measures activated', time: ago(4), author: 'Agent Meera' }], cooldown_until: null },
  { id: 16, ticket_id: 'TKT-016', title: 'PPE Missing — Warehouse Workers', description: 'Two workers at loading bay not wearing safety vests. Violation captured by AI PPE detection.', status: 'RESOLVED', priority: 2, alert_type: 'PPE Detection', alert_type_detail: { name: 'PPE Detection', category: 'Advanced AI' }, camera_name: 'CAM-09 Loading Bay', camera_error_info: 'CAM-09 Loading Bay (192.168.2.103)', site_name: 'Industrial Zone Alpha', branch_code: 'IZA-003', created_at: ago(90), contacts_info: 'Safety Officer: +91-98765-00008', snapshot: null, assigned_to: 107, assigned_to_detail: { username: 'agent_tom', name: 'Agent Tom' }, resolved_at: ago(70), report: { remarks: 'Workers issued safety vests. Supervisor briefed on compliance.', action_taken: 'Safety vests distributed, verbal warning issued' }, remarks: [{ text: 'Workers identified and approached', time: ago(85), author: 'Agent Tom' }, { text: 'Vests issued, area cleared', time: ago(72), author: 'Agent Tom' }], cooldown_until: null },

  // Tickets with cooldown demos
  { id: 17, ticket_id: 'TKT-017', title: 'Loitering at Emergency Exit', description: 'Person detected loitering near emergency exit for 15+ minutes.', status: 'ASSIGNED', priority: 3, alert_type: 'Loitering Detection', alert_type_detail: { name: 'Loitering Detection', category: 'Human Activity' }, camera_name: 'CAM-06 Emergency Exit', camera_error_info: 'CAM-06 Emergency Exit (192.168.1.105)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(4), contacts_info: 'Security: +91-98765-00013', snapshot: null, assigned_to: 109, assigned_to_detail: { username: 'agent_arjun', name: 'Agent Arjun' }, remarks: [], cooldown_until: new Date(Date.now() + 60000).toISOString() }, // Active cooldown!

  { id: 18, ticket_id: 'TKT-018', title: 'Object Missing — Executive Office', description: 'Laptop removed from executive office after hours. Motion detected at 2:30 AM.', status: 'NEW', priority: 2, alert_type: 'Object Missing', alert_type_detail: { name: 'Object Missing', category: 'Security' }, camera_name: 'CAM-10 Executive Suite', camera_error_info: 'CAM-10 Executive Suite (192.168.3.101)', site_name: 'Executive Tower', branch_code: 'EXT-004', created_at: ago(1), contacts_info: 'Executive Security: +91-98765-00014\nPolice: 100', snapshot: null, assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: null },

  { id: 19, ticket_id: 'TKT-019', title: 'Stay Duration Alert — Lobby', description: 'Visitor in lobby exceeding 45-minute stay limit. No appointment registered.', status: 'NEW', priority: 3, alert_type: 'Stay Duration', alert_type_detail: { name: 'Stay Duration', category: 'Human Activity' }, camera_name: 'CAM-01 Main Entrance', camera_error_info: 'CAM-01 Main Entrance (192.168.1.101)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(14), contacts_info: 'Reception: Ext 100', snapshot: null, assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: null },

  { id: 20, ticket_id: 'TKT-020', title: 'Gender Detection Alert — Restricted Zone', description: 'Male individual detected in female-only changing area. Immediate verification required.', status: 'NEW', priority: 2, alert_type: 'Gender Detection', alert_type_detail: { name: 'Gender Detection', category: 'Advanced AI' }, camera_name: 'CAM-11 Retail Floor', camera_error_info: 'CAM-11 Retail Floor (192.168.4.101)', site_name: 'Metro Mall Complex', branch_code: 'MMC-005', created_at: ago(1), contacts_info: 'Mall Security: +91-98765-00010', snapshot: null, assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: null },

  // Resolved tickets for analytics
  { id: 21, ticket_id: 'TKT-021', title: 'Intrusion Alert — Warehouse (Resolved)', description: 'Stray animal triggered perimeter sensor. False alarm confirmed.', status: 'RESOLVED', priority: 1, alert_type: 'Intrusion Crossing', alert_type_detail: { name: 'Intrusion Crossing', category: 'Security' }, camera_name: 'CAM-04 Warehouse Gate', camera_error_info: 'CAM-04 Warehouse Gate (192.168.2.101)', site_name: 'Industrial Zone Alpha', branch_code: 'IZA-003', created_at: ago(180), resolved_at: ago(165), contacts_info: 'Warehouse: +91-98765-00006', snapshot: null, assigned_to: 101, assigned_to_detail: { username: 'agent_smith', name: 'Agent Smith' }, report: { remarks: 'Stray animal. Perimeter sensor sensitivity adjusted.', action_taken: 'Sensor recalibrated. Area clear.' }, remarks: [{ text: 'Checking CCTV footage', time: ago(178), author: 'Agent Smith' }, { text: 'Animal identified, false alarm', time: ago(170), author: 'Agent Smith' }], cooldown_until: null },
  { id: 22, ticket_id: 'TKT-022', title: 'Camera Restored — Parking Lot', description: 'CAM-02 restored after 5 minute outage. Power cycle resolved issue.', status: 'RESOLVED', priority: 2, alert_type: 'Camera Blackout', alert_type_detail: { name: 'Camera Blackout', category: 'Security' }, camera_name: 'CAM-02 Parking Lot A', camera_error_info: 'CAM-02 Parking Lot A (192.168.1.102)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(240), resolved_at: ago(230), contacts_info: 'IT: Ext 404', snapshot: null, assigned_to: 106, assigned_to_detail: { username: 'agent_lisa', name: 'Agent Lisa' }, report: { remarks: 'Power cycle resolved the camera blackout.', action_taken: 'UPS battery replaced, firmware updated.' }, remarks: [], cooldown_until: null },
  { id: 23, ticket_id: 'TKT-023', title: 'Queue Length Exceeded — Mall', description: 'Queue at billing counter exceeded 15 people. Wait time averaging 12 minutes.', status: 'RESOLVED', priority: 3, alert_type: 'Queue Management', alert_type_detail: { name: 'Queue Management', category: 'Analytics' }, camera_name: 'CAM-11 Retail Floor', camera_error_info: 'CAM-11 Retail Floor (192.168.4.101)', site_name: 'Metro Mall Complex', branch_code: 'MMC-005', created_at: ago(120), resolved_at: ago(100), contacts_info: 'Mall Ops: +91-98765-00016', snapshot: null, assigned_to: 104, assigned_to_detail: { username: 'agent_priya', name: 'Agent Priya' }, report: { remarks: 'Additional billing counter opened. Queue cleared.', action_taken: 'Counter 3 activated, staff redirected.' }, remarks: [], cooldown_until: null },
  { id: 24, ticket_id: 'TKT-024', title: 'Face Match — Known Offender', description: 'AI matched face with known offender database. 92% confidence. Individual at main entrance.', status: 'RESOLVED', priority: 1, alert_type: 'Face Recognition', alert_type_detail: { name: 'Face Recognition', category: 'Advanced AI' }, camera_name: 'CAM-01 Main Entrance', camera_error_info: 'CAM-01 Main Entrance (192.168.1.101)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(300), resolved_at: ago(270), contacts_info: 'Police: 100\nSecurity Chief: +91-98765-00001', snapshot: null, assigned_to: 109, assigned_to_detail: { username: 'agent_arjun', name: 'Agent Arjun' }, report: { remarks: 'Individual was a visitor with scheduled meeting. False positive due to similar appearance.', action_taken: 'Verified identity, updated database to prevent future false match.' }, remarks: [{ text: 'Police notified as precaution', time: ago(298), author: 'Agent Arjun' }, { text: 'Identity confirmed via visitor log', time: ago(280), author: 'Agent Arjun' }], cooldown_until: null },

  // More bulk tickets
  { id: 25, ticket_id: 'TKT-025', title: 'Waiting Time Alert — Reception', description: 'Average visitor waiting time exceeds 20 minutes at HQ reception.', status: 'ASSIGNED', priority: 3, alert_type: 'Waiting Time', alert_type_detail: { name: 'Waiting Time', category: 'Analytics' }, camera_name: 'CAM-05 Reception Desk', camera_error_info: 'CAM-05 Reception Desk (192.168.1.104)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(22), contacts_info: 'Reception: Ext 100', snapshot: null, assigned_to: 110, assigned_to_detail: { username: 'agent_meera', name: 'Agent Meera' }, remarks: [], cooldown_until: null },
  { id: 26, ticket_id: 'TKT-026', title: 'Unauthorized Vehicle — Parking Lot', description: 'AI tracked unauthorized vehicle entering restricted parking zone B.', status: 'NEW', priority: 1, alert_type: 'Unauthorized Tracking', alert_type_detail: { name: 'Unauthorized Tracking', category: 'Security' }, camera_name: 'CAM-02 Parking Lot A', camera_error_info: 'CAM-02 Parking Lot A (192.168.1.102)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(1), contacts_info: 'Parking Security: +91-98765-00011\nPolice: 100', snapshot: null, assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: new Date(Date.now() + 90000).toISOString() },

  { id: 27, ticket_id: 'TKT-027', title: 'Seat Occupancy Exceeded — Cafeteria', description: 'Cafeteria seating capacity exceeded during lunch rush. 120% occupancy detected.', status: 'ASSIGNED', priority: 3, alert_type: 'Seat Occupancy Time', alert_type_detail: { name: 'Seat Occupancy Time', category: 'Analytics' }, camera_name: 'CAM-08 Staff Cafeteria', camera_error_info: 'CAM-08 Staff Cafeteria (192.168.1.106)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(45), contacts_info: 'Facilities: +91-98765-00020', snapshot: null, assigned_to: 101, assigned_to_detail: { username: 'agent_smith', name: 'Agent Smith' }, remarks: [], cooldown_until: null },
  { id: 28, ticket_id: 'TKT-028', title: 'Repeat Visitor Alert — Mall', description: 'Individual identified as repeat visitor (5th visit this week) lingering near jewelry section.', status: 'NEW', priority: 3, alert_type: 'Visitor Repeat', alert_type_detail: { name: 'Visitor Repeat', category: 'Analytics' }, camera_name: 'CAM-11 Retail Floor', camera_error_info: 'CAM-11 Retail Floor (192.168.4.101)', site_name: 'Metro Mall Complex', branch_code: 'MMC-005', created_at: ago(9), contacts_info: 'Mall Security: +91-98765-00010', snapshot: null, assigned_to: null, assigned_to_detail: null, remarks: [], cooldown_until: null },
  { id: 29, ticket_id: 'TKT-029', title: 'Staff Presence — Night Shift Check', description: 'Staff presence verified at designated stations for night shift.', status: 'RESOLVED', priority: 3, alert_type: 'Staff Presence', alert_type_detail: { name: 'Staff Presence', category: 'Human Activity' }, camera_name: 'CAM-04 Warehouse Gate', camera_error_info: 'CAM-04 Warehouse Gate (192.168.2.101)', site_name: 'Industrial Zone Alpha', branch_code: 'IZA-003', created_at: ago(360), resolved_at: ago(350), contacts_info: 'Night Supervisor: +91-98765-00021', snapshot: null, assigned_to: 103, assigned_to_detail: { username: 'agent_mike', name: 'Agent Mike' }, report: { remarks: 'All stations manned. Shift check completed.', action_taken: 'Logged and confirmed.' }, remarks: [], cooldown_until: null },
  { id: 30, ticket_id: 'TKT-030', title: 'Visitor Count Spike — HQ Lobby', description: 'Total visitor count today exceeds 200 (threshold: 150). Unusual traffic pattern detected.', status: 'ASSIGNED', priority: 3, alert_type: 'Visitor Count (Total)', alert_type_detail: { name: 'Visitor Count (Total)', category: 'Analytics' }, camera_name: 'CAM-01 Main Entrance', camera_error_info: 'CAM-01 Main Entrance (192.168.1.101)', site_name: 'HQ Corporate Center', branch_code: 'HQ-001', created_at: ago(16), contacts_info: 'Reception: Ext 100', snapshot: null, assigned_to: 105, assigned_to_detail: { username: 'agent_raj', name: 'Agent Raj' }, remarks: [], cooldown_until: null },
];

// ── Analytics Data ────────────────────────────────────────
export const ANALYTICS_DATA = {
  // Alerts over time (last 7 days)
  alerts_over_time: [
    { date: new Date(Date.now() - 86400000 * 6).toISOString(), count: 18, intrusion: 3, crowd: 4, ppe: 2, blackout: 2, other: 7 },
    { date: new Date(Date.now() - 86400000 * 5).toISOString(), count: 24, intrusion: 5, crowd: 6, ppe: 3, blackout: 1, other: 9 },
    { date: new Date(Date.now() - 86400000 * 4).toISOString(), count: 15, intrusion: 2, crowd: 3, ppe: 1, blackout: 3, other: 6 },
    { date: new Date(Date.now() - 86400000 * 3).toISOString(), count: 31, intrusion: 7, crowd: 8, ppe: 4, blackout: 2, other: 10 },
    { date: new Date(Date.now() - 86400000 * 2).toISOString(), count: 22, intrusion: 4, crowd: 5, ppe: 2, blackout: 4, other: 7 },
    { date: new Date(Date.now() - 86400000 * 1).toISOString(), count: 28, intrusion: 6, crowd: 7, ppe: 3, blackout: 1, other: 11 },
    { date: new Date().toISOString(), count: 19, intrusion: 3, crowd: 4, ppe: 2, blackout: 2, other: 8 },
  ],
  // Detection-wise totals
  detection_counts: {
    'Intrusion Crossing': 30,
    'Unauthorized Tracking': 18,
    'Camera Blackout': 15,
    'Object Missing': 12,
    'Unattended Object': 8,
    'Crowd Detection': 37,
    'Loitering Detection': 22,
    'Staff Presence': 45,
    'Staff Seat Absence': 19,
    'Stay Duration': 14,
    'Visitor Count (Total)': 52,
    'Visitor Unique': 38,
    'Visitor Repeat': 14,
    'Waiting Time': 28,
    'Queue Management': 16,
    'Seat Occupancy Time': 11,
    'Face Recognition': 24,
    'Gender Detection': 9,
    'PPE Detection': 21,
  },
  // Visitor analytics
  visitor_stats: {
    total_today: 234,
    unique_today: 189,
    repeat_today: 45,
    avg_stay_minutes: 32,
    peak_hour: '11:00 AM',
    hourly_data: [
      { hour: '08:00', total: 12, unique: 10 },
      { hour: '09:00', total: 28, unique: 24 },
      { hour: '10:00', total: 35, unique: 30 },
      { hour: '11:00', total: 42, unique: 36 },
      { hour: '12:00', total: 38, unique: 31 },
      { hour: '13:00', total: 30, unique: 25 },
      { hour: '14:00', total: 25, unique: 20 },
      { hour: '15:00', total: 22, unique: 18 },
      { hour: '16:00', total: 18, unique: 15 },
    ]
  },
  // Queue analytics
  queue_stats: {
    current_queue_length: 8,
    avg_wait_time_mins: 7.5,
    max_wait_time_mins: 18,
    service_rate_per_hour: 24,
    total_served_today: 156,
    queues: [
      { name: 'Reception', length: 3, avg_wait: 5 },
      { name: 'Billing Counter 1', length: 5, avg_wait: 8 },
      { name: 'Billing Counter 2', length: 2, avg_wait: 4 },
      { name: 'Customer Service', length: 6, avg_wait: 12 },
    ]
  },
  // Staff activity
  staff_stats: {
    total_staff: 45,
    present: 38,
    absent: 7,
    presence_pct: 84.4,
    seat_absences_today: 12,
    avg_seat_absence_mins: 8,
    shift_compliance: 91.2,
  },
  // Camera health
  camera_health: {
    total: 12,
    active: 11,
    offline: 1,
    intermittent: 1,
    blackout_events_today: 4,
    avg_uptime_pct: 97.8,
    cameras: CAMERAS.map(c => ({
      ...c,
      uptime_pct: c.is_active ? (95 + Math.random() * 5).toFixed(1) : 0,
      blackout_count: c.is_active ? Math.floor(Math.random() * 3) : 5,
    }))
  },
  // Face recognition
  face_recognition: {
    total_scans_today: 312,
    recognized: 278,
    unknown: 34,
    recognition_rate: 89.1,
    male: 186,
    female: 126,
    alerts_triggered: 3,
  },
  // Agent performance
  agent_performance: AGENTS.filter(a => a.role === 'MONITORING_AGENT').map(a => ({
    name: a.name,
    resolved: a.tickets_resolved,
    pending: a.tickets_pending,
    avg_resolution_mins: Math.floor(15 + Math.random() * 30),
  })),
};

// ── Activity Logs (simulated 10-min intervals) ────────────
export const generateActivityLogs = (agentId) => {
  const logs = [];
  const actions = [
    'Logged in',
    'Ticket TKT-{n} opened',
    'Ticket TKT-{n} attended',
    'Added remark to TKT-{n}',
    'Ticket TKT-{n} resolved',
    'Paused for tea break',
    'Resumed from break',
    'Ticket TKT-{n} parked',
    'Requested reassignment for TKT-{n}',
    'Checked camera feed CAM-{c}',
  ];
  for (let i = 0; i < 12; i++) {
    const action = actions[Math.floor(Math.random() * actions.length)]
      .replace('{n}', String(Math.floor(Math.random() * 30) + 1).padStart(3, '0'))
      .replace('{c}', String(Math.floor(Math.random() * 12) + 1).padStart(2, '0'));
    logs.push({
      id: i + 1,
      agent_id: agentId,
      action,
      timestamp: new Date(Date.now() - i * 600000).toISOString(), // every 10 mins
    });
  }
  return logs.reverse(); // ascending order
};
