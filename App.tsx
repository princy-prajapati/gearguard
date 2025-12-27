
import React, { useState } from 'react';
import { 
  AppState, 
  Equipment, 
  MaintenanceRequest, 
  User, 
  Team, 
  WorkCenter,
  Part,
  TestActivity,
  MaintenanceStatus,
  EquipmentCategory,
  RequestKeyword
} from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import RequestsView from './components/RequestsView';
import EquipmentView from './components/EquipmentView';
import WorkCentersView from './components/WorkCentersView';
import ScheduleView from './components/ScheduleView';
import Auth from './components/Auth';
import TeamsView from './components/TeamsView';
import PartsView from './components/PartsView';
import TestActivityView from './components/TestActivityView';
import EquipmentCategoriesView from './components/EquipmentCategoriesView';
import KeywordsView from './components/KeywordsView';
import UsersView from './components/UsersView';

const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Princy Prajapati', email: 'princy@gearguard.com', role: 'Admin' },
  { id: 'u2', name: 'Abigail Peterson', email: 'abigail@gearguard.com', role: 'Technician' },
  { id: 'u3', name: 'Marc Demo', email: 'marc@gearguard.com', role: 'Technician' },
  { id: 'u4', name: 'Priya Sharma', email: 'priya@gearguard.com', role: 'Technician' },
  { id: 'u5', name: 'Arjun Patel', email: 'arjun@gearguard.com', role: 'Technician' },
  { id: 'u6', name: 'Neha Desai', email: 'neha@gearguard.com', role: 'Technician' },
  { id: 'u7', name: 'Rakesh Mehta', email: 'rakesh@gearguard.com', role: 'Technician' },
  { id: 'u8', name: 'Sneha Joshi', email: 'sneha@gearguard.com', role: 'Technician' },
  { id: 'u9', name: 'Ishaan Kapoor', email: 'ishaan@gearguard.com', role: 'Technician' },
  { id: 'u10', name: 'Meera Iyer', email: 'meera@gearguard.com', role: 'Technician' },
  { id: 'u11', name: 'Kabir Malhotra', email: 'kabir@gearguard.com', role: 'Technician' },
  { id: 'u12', name: 'Tanvi Rao', email: 'tanvi@gearguard.com', role: 'Technician' },
  { id: 'u13', name: 'Aditya Sen', email: 'aditya@gearguard.com', role: 'Technician' },
  { id: 'u14', name: 'Ritika Bhandari', email: 'ritika@gearguard.com', role: 'Technician' },
  { id: 'u15', name: 'Siddharth Jain', email: 'siddharth@gearguard.com', role: 'Manager' },
  { id: 'u16', name: 'Nisha Kulkarni', email: 'nisha@gearguard.com', role: 'Technician' },
  { id: 'u17', name: 'Rahul Verma', email: 'rahul@gearguard.com', role: 'Technician' },
  { id: 'u18', name: 'Pooja Nair', email: 'pooja@gearguard.com', role: 'Technician' },
  { id: 'u19', name: 'Arvind Krishnan', email: 'arvind@gearguard.com', role: 'Manager' },
  { id: 'u20', name: 'Divya Shah', email: 'divya@gearguard.com', role: 'Technician' },
  { id: 'u21', name: 'Yash Panchal', email: 'yash@gearguard.com', role: 'Technician' },
  { id: 'u22', name: 'Hasti Garala', email: 'hasti@gearguard.com', role: 'Technician' },
  { id: 'u23', name: 'Rishita Raulji', email: 'rishita@gearguard.com', role: 'Technician' },
];

const MOCK_CATEGORIES: EquipmentCategory[] = [
  { id: 'cat1', name: 'Monitors' },
  { id: 'cat2', name: 'Laptops' },
  { id: 'cat3', name: 'Servers' },
  { id: 'cat4', name: 'Software' },
];

const MOCK_TEAMS: Team[] = [
  { id: 't1', name: 'IT Support', company: 'GearGuard HQ', members: [MOCK_USERS[1], MOCK_USERS[3], MOCK_USERS[20]] },
  { id: 't2', name: 'Electrical', company: 'GearGuard HQ', members: [MOCK_USERS[4], MOCK_USERS[21]] },
  { id: 't3', name: 'Mechanical', company: 'GearGuard HQ', members: [MOCK_USERS[2], MOCK_USERS[22]] },
  { id: 't4', name: 'Facilities', company: 'GearGuard HQ', members: [MOCK_USERS[5]] },
  { id: 't5', name: 'Network Operations', company: 'GearGuard HQ', members: [MOCK_USERS[6]] },
  { id: 't8', name: 'Data Management', company: 'GearGuard HQ', members: [MOCK_USERS[8], MOCK_USERS[9], MOCK_USERS[10], MOCK_USERS[11], MOCK_USERS[12], MOCK_USERS[13]] },
  { id: 't7', name: 'Finance', company: 'GearGuard HQ', members: [MOCK_USERS[14], MOCK_USERS[15], MOCK_USERS[16], MOCK_USERS[17], MOCK_USERS[18], MOCK_USERS[19]] },
];

const MOCK_EQUIPMENT: Equipment[] = [
  { 
    id: 'e1', name: 'HP Victus i5', categoryId: 'cat2', company: 'GearGuard HQ', 
    usedBy: 'Employee', maintenanceTeamId: 't1', assignedDate: '2025-01-10', 
    technicianId: 'u2', employee: 'Alice Smith', location: 'Floor 1', department: 'Dev',
    workCenterId: 'wc1', description: 'Development laptop', serialNumber: 'VIC-I5-001', health: 92 
  },
  { 
    id: 'e2', name: 'HP Victus i7', categoryId: 'cat2', company: 'GearGuard HQ', 
    usedBy: 'Employee', maintenanceTeamId: 't1', assignedDate: '2025-01-12', 
    technicianId: 'u3', employee: 'Arjun Patel', location: 'Floor 1', department: 'Dev',
    workCenterId: 'wc1', description: 'Power dev machine', serialNumber: 'VIC-I7-992', health: 98 
  },
  { 
    id: 'e3', name: 'Dell Latitude 5420', categoryId: 'cat2', company: 'GearGuard HQ', 
    usedBy: 'Employee', maintenanceTeamId: 't1', assignedDate: '2025-02-01', 
    technicianId: 'u1', employee: 'Tejas Modi', location: 'Floor 2', department: 'Admin',
    workCenterId: 'wc2', description: 'Enterprise Laptop', serialNumber: 'LAT-5420-TX', health: 45 
  },
  { 
    id: 'e4', name: 'HP EliteBook 840 G7', categoryId: 'cat2', company: 'GearGuard HQ', 
    usedBy: 'Employee', maintenanceTeamId: 't1', assignedDate: '2025-01-20', 
    technicianId: 'u15', employee: 'Siddharth Jain', location: 'Executive Suite', department: 'Management',
    workCenterId: 'wc1', description: 'Management ultra-book', serialNumber: 'EB-840-G7', health: 100 
  },
  { 
    id: 'e5', name: 'Lenovo ThinkPad T14', categoryId: 'cat2', company: 'GearGuard HQ', 
    usedBy: 'Employee', maintenanceTeamId: 't7', assignedDate: '2025-02-15', 
    technicianId: 'u16', employee: 'Nisha Kulkarni', location: 'Floor 3', department: 'Finance',
    workCenterId: 'wc2', description: 'Finance workstation', serialNumber: 'TP-T14-X1', health: 82 
  },
  { 
    id: 'e6', name: 'Acer Aspire 5', categoryId: 'cat2', company: 'GearGuard HQ', 
    usedBy: 'Employee', maintenanceTeamId: 't8', assignedDate: '2025-02-20', 
    technicianId: 'u9', employee: 'Ishaan Kapoor', location: 'Data Lab', department: 'Data',
    workCenterId: 'wc1', description: 'Data entry node', serialNumber: 'AS-5-ACER', health: 76 
  },
  { 
    id: 'e7', name: 'Asus ZenBook 14', categoryId: 'cat2', company: 'GearGuard HQ', 
    usedBy: 'Employee', maintenanceTeamId: 't1', assignedDate: '2025-03-01', 
    technicianId: 'u2', employee: 'Abigail Peterson', location: 'IT Support Hub', department: 'IT',
    workCenterId: 'wc1', description: 'Support utility laptop', serialNumber: 'ZB-14-ASUS', health: 95 
  },
];

const MOCK_KEYWORDS: RequestKeyword[] = [
  { id: 'k1', keyword: 'Hardware Failure', requestable: true, categoryId: 'cat2' },
  { id: 'k2', keyword: 'Software Glitch', requestable: true, categoryId: 'cat4' },
  { id: 'k3', keyword: 'Calibration', requestable: true, categoryId: 'cat1' },
];

const MOCK_REQUESTS: MaintenanceRequest[] = [
  {
    id: 'r1', subject: 'Memory Upgrade', equipmentId: 'e3', createdById: 'u1',
    requestDate: '2025-12-18', maintenanceType: 'Corrective', teamId: 't1',
    technicianId: 'u4', scheduledDate: '2025-12-28 14:30:00', duration: '00:00',
    priority: 'Low', status: 'New', company: 'GearGuard'
  }
];

const MOCK_WORK_CENTERS: WorkCenter[] = [
  { id: 'wc1', code: 'IT-LAB-01', tag: 'LAB', alternativeWorkCenters: [], costPerHour: 45.00, capacityTimeEfficiency: 95, oeeTarget: 88.00 },
  { id: 'wc2', code: 'REPAIR-HUB', tag: 'HUB', alternativeWorkCenters: [], costPerHour: 30.00, capacityTimeEfficiency: 85, oeeTarget: 80.00 },
];

const MOCK_PARTS: Part[] = [
  { id: 'p1', code: 'RAM-16-DDR4', name: '16GB DDR4 RAM', workCenterId: 'wc1', cost: 65.00, quantity: 45, oeeTarget: 90 },
];

const MOCK_TESTS: TestActivity[] = [
  { id: 'tst1', equipmentId: 'e1', testType: 'OEE Validation', date: '2025-05-01', result: 'Pass', comment: 'Stable under load' },
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<AppState>(AppState.AUTH);
  const [user, setUser] = useState<User | null>(null);
  const [requests, setRequests] = useState<MaintenanceRequest[]>(MOCK_REQUESTS);
  const [equipment] = useState<Equipment[]>(MOCK_EQUIPMENT);

  const handleLogin = (u: User) => {
    setUser({ ...u, name: 'Princy Prajapati', role: 'Admin' });
    setCurrentPage(AppState.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage(AppState.AUTH);
  };

  const addRequest = (req: MaintenanceRequest) => setRequests([...requests, req]);
  const updateRequestStatus = (id: string, status: MaintenanceStatus) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status } : r));
  };
  const deleteRequest = (id: string) => {
    setRequests(requests.filter(r => r.id !== id));
  };

  const renderContent = () => {
    switch (currentPage) {
      case AppState.DASHBOARD:
        return <Dashboard equipment={equipment} requests={requests} onNavigate={setCurrentPage} />;
      case AppState.REQUESTS:
        return <RequestsView requests={requests} equipment={equipment} users={MOCK_USERS} teams={MOCK_TEAMS} workCenters={MOCK_WORK_CENTERS} onAddRequest={addRequest} onUpdateStatus={updateRequestStatus} onDeleteRequest={deleteRequest} />;
      case AppState.EQUIPMENT:
        return <EquipmentView equipment={equipment} teams={MOCK_TEAMS} users={MOCK_USERS} workCenters={MOCK_WORK_CENTERS} categories={MOCK_CATEGORIES} requests={requests} onNavigateToRequests={() => setCurrentPage(AppState.REQUESTS)} />;
      case AppState.EQUIPMENT_CATEGORIES:
        return <EquipmentCategoriesView categories={MOCK_CATEGORIES} users={MOCK_USERS} />;
      case AppState.WORK_CENTERS:
        return <WorkCentersView workCenters={MOCK_WORK_CENTERS} />;
      case AppState.SCHEDULE:
        return <ScheduleView requests={requests} />;
      case AppState.TEAMS:
        return <TeamsView teams={MOCK_TEAMS} users={MOCK_USERS} />;
      case AppState.PARTS:
        return <PartsView parts={MOCK_PARTS} workCenters={MOCK_WORK_CENTERS} />;
      case AppState.TEST_ACTIVITY:
        return <TestActivityView tests={MOCK_TESTS} equipment={equipment} />;
      case AppState.KEYWORDS:
        return <KeywordsView keywords={MOCK_KEYWORDS} categories={MOCK_CATEGORIES} />;
      case AppState.USERS:
        return <UsersView users={MOCK_USERS} />;
      default:
        return <Dashboard equipment={equipment} requests={requests} onNavigate={setCurrentPage} />;
    }
  };

  if (currentPage === AppState.AUTH) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      <Sidebar activePage={currentPage} setPage={setCurrentPage} onLogout={handleLogout} user={user} />
      <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
