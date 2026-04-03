import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { table } from '@devvai/devv-code-backend';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Users, 
  MessageSquare, 
  Briefcase, 
  Info, 
  Phone,
  Trash2,
  Plus,
  Save,
  Shield,
  ShieldCheck,
  FolderKanban,
  Building2,
  Edit,
  X,
  LogOut,
  Mail,
  User,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Inquiry {
  _id: string;
  _uid: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  status: string;
  created_at: string;
}

interface AdminUser {
  _id: string;
  _uid: string;
  email: string;
  role: string;
  granted_by: string;
  created_at: string;
  status: string;
}

interface Service {
  _id: string;
  _uid: string;
  service_id: string;
  title: string;
  description: string;
  icon: string;
  features: string;
  order: number;
  status: string;
}

interface AboutSection {
  _id: string;
  _uid: string;
  section_id: string;
  title: string;
  content: string;
  data: string;
}

interface ContactInfo {
  _id: string;
  _uid: string;
  info_type: string;
  label: string;
  value: string;
  icon: string;
  order: number;
}

interface Project {
  _id: string;
  _uid: string;
  title: string;
  description: string;
  client_name: string;
  status: string;
  start_date: string;
  end_date: string;
  technologies: string;
  image_url: string;
  category: string;
}

interface Client {
  _id: string;
  _uid: string;
  name: string;
  industry: string;
  logo_url: string;
  website: string;
  testimonial: string;
  testimonial_author: string;
  testimonial_role: string;
  partnership_start: string;
  is_featured: string;
}

interface TeamMember {
  _id: string;
  _uid: string;
  name: string;
  position: string;
  bio: string;
  email: string;
  phone: string;
  photo_url: string;
  linkedin: string;
  twitter: string;
  order: number;
  status: string;
}

export default function AdminPage() {
  const { user, isMasterAdmin, logout } = useAuthStore();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Stats
  const [stats, setStats] = useState({
    totalInquiries: 0,
    newInquiries: 0,
    totalProjects: 0,
    totalClients: 0,
    totalTeamMembers: 0
  });

  // Inquiries state
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(true);

  // Admin users state
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [loadingAdmins, setLoadingAdmins] = useState(false);

  // Services state
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [loadingServices, setLoadingServices] = useState(false);

  // About content state
  const [aboutSections, setAboutSections] = useState<AboutSection[]>([]);
  const [editingAbout, setEditingAbout] = useState<AboutSection | null>(null);
  const [loadingAbout, setLoadingAbout] = useState(false);

  // Contact info state
  const [contactInfo, setContactInfo] = useState<ContactInfo[]>([]);
  const [editingContact, setEditingContact] = useState<ContactInfo | null>(null);
  const [loadingContact, setLoadingContact] = useState(false);

  // Projects state
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [loadingProjects, setLoadingProjects] = useState(false);

  // Clients state
  const [clients, setClients] = useState<Client[]>([]);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [loadingClients, setLoadingClients] = useState(false);

  // Team Members state
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [editingTeamMember, setEditingTeamMember] = useState<TeamMember | null>(null);
  const [loadingTeamMembers, setLoadingTeamMembers] = useState(false);

  const currentUserId = user?.uid || '';

  useEffect(() => {
    loadInquiries();
    if (isMasterAdmin()) {
      loadAdminUsers();
    }
    loadServices();
    loadAboutSections();
    loadContactInfo();
    loadProjects();
    loadClients();
    loadTeamMembers();
  }, []);

  // Calculate stats
  useEffect(() => {
    setStats({
      totalInquiries: inquiries.length,
      newInquiries: inquiries.filter(i => i.status === 'new').length,
      totalProjects: projects.length,
      totalClients: clients.length,
      totalTeamMembers: teamMembers.filter(m => m.status === 'active').length
    });
  }, [inquiries, projects, clients, teamMembers]);

  // Inquiries Management
  const loadInquiries = async () => {
    try {
      setLoadingInquiries(true);
      console.log('📋 Loading inquiries from table: f9h99qfhaznk');
      
      const response = await table.getItems('f9h99qfhaznk', {
        sort: '_id',
        order: 'desc',
        limit: 100,
      });
      
      console.log('✅ Inquiries loaded successfully:', response.items?.length || 0);
      setInquiries(response.items as Inquiry[] || []);
    } catch (error) {
      console.error('❌ Failed to load inquiries:', error);
      toast({
        title: 'Error',
        description: 'Failed to load inquiries. Please check console for details.',
        variant: 'destructive',
      });
    } finally {
      setLoadingInquiries(false);
    }
  };

  const updateInquiryStatus = async (inquiry: Inquiry, newStatus: string) => {
    try {
      await table.updateItem('f9h99qfhaznk', {
        _uid: inquiry._uid,
        _id: inquiry._id,
        status: newStatus,
      });
      toast({ title: 'Success', description: 'Inquiry status updated' });
      loadInquiries();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update inquiry',
        variant: 'destructive',
      });
    }
  };

  const deleteInquiry = async (inquiry: Inquiry) => {
    if (!confirm('Are you sure you want to delete this inquiry?')) return;
    try {
      await table.deleteItem('f9h99qfhaznk', {
        _uid: inquiry._uid,
        _id: inquiry._id,
      });
      toast({ title: 'Success', description: 'Inquiry deleted' });
      loadInquiries();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete inquiry',
        variant: 'destructive',
      });
    }
  };

  // Admin Users Management
  const loadAdminUsers = async () => {
    try {
      setLoadingAdmins(true);
      const response = await table.getItems('fcjp6eod8mbk', {
        limit: 100,
      });
      setAdminUsers(response.items as AdminUser[] || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load admin users',
        variant: 'destructive',
      });
    } finally {
      setLoadingAdmins(false);
    }
  };

  const addAdminUser = async () => {
    if (!newAdminEmail || !isMasterAdmin()) return;
    
    const existingAdmin = adminUsers.find(admin => admin.email === newAdminEmail);
    if (existingAdmin) {
      toast({
        title: 'Error',
        description: 'This email already has admin access',
        variant: 'destructive',
      });
      return;
    }

    try {
      await table.addItem('fcjp6eod8mbk', {
        email: newAdminEmail,
        role: 'admin',
        granted_by: user?.email || '',
        status: 'active',
      });
      toast({ title: 'Success', description: 'Admin access granted' });
      setNewAdminEmail('');
      loadAdminUsers();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to add admin user',
        variant: 'destructive',
      });
    }
  };

  const revokeAdminAccess = async (admin: AdminUser) => {
    if (!confirm(`Revoke admin access for ${admin.email}?`)) return;
    try {
      await table.updateItem('fcjp6eod8mbk', {
        _uid: admin._uid,
        _id: admin._id,
        status: 'revoked',
      });
      toast({ title: 'Success', description: 'Admin access revoked' });
      loadAdminUsers();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to revoke access',
        variant: 'destructive',
      });
    }
  };

  // Services Management
  const loadServices = async () => {
    try {
      setLoadingServices(true);
      const response = await table.getItems('fcjp6eo0r4lc', {
        limit: 100,
      });
      setServices(response.items as Service[] || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load services',
        variant: 'destructive',
      });
    } finally {
      setLoadingServices(false);
    }
  };

  const saveService = async (service: Partial<Service>) => {
    if (!currentUserId) {
      toast({
        title: 'Error',
        description: 'User not authenticated',
        variant: 'destructive',
      });
      return;
    }

    // Validate required fields
    if (!service.title || !service.description) {
      toast({
        title: 'Validation Error',
        description: 'Service title and description are required',
        variant: 'destructive',
      });
      return;
    }

    try {
      if (service._id && service._uid) {
        await table.updateItem('fcjp6eo0r4lc', {
          _uid: service._uid,
          _id: service._id,
          service_id: service.service_id,
          title: service.title,
          description: service.description,
          icon: service.icon,
          features: service.features,
          order: service.order || 0,
          status: service.status || 'active',
        });
      } else {
        await table.addItem('fcjp6eo0r4lc', {
          _uid: currentUserId,
          service_id: service.service_id,
          title: service.title,
          description: service.description,
          icon: service.icon,
          features: service.features,
          order: service.order || 0,
          status: service.status || 'active',
        });
      }
      toast({ title: 'Success', description: 'Service saved successfully' });
      setEditingService(null);
      loadServices();
    } catch (error) {
      console.error('Save service error:', error);
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save service',
        variant: 'destructive',
      });
    }
  };

  const deleteService = async (service: Service) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    try {
      await table.deleteItem('fcjp6eo0r4lc', {
        _uid: service._uid,
        _id: service._id,
      });
      toast({ title: 'Success', description: 'Service deleted' });
      loadServices();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete service',
        variant: 'destructive',
      });
    }
  };

  // About Content Management
  const loadAboutSections = async () => {
    try {
      setLoadingAbout(true);
      const response = await table.getItems('fcjp6eo88tmo', {
        limit: 100,
      });
      setAboutSections(response.items as AboutSection[] || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load about sections',
        variant: 'destructive',
      });
    } finally {
      setLoadingAbout(false);
    }
  };

  const saveAboutSection = async (section: Partial<AboutSection>) => {
    if (!currentUserId) {
      toast({
        title: 'Error',
        description: 'User not authenticated',
        variant: 'destructive',
      });
      return;
    }

    // Validate required fields
    if (!section.title || !section.content) {
      toast({
        title: 'Validation Error',
        description: 'Title and content are required',
        variant: 'destructive',
      });
      return;
    }

    try {
      if (section._id && section._uid) {
        await table.updateItem('fcjp6eo88tmo', {
          _uid: section._uid,
          _id: section._id,
          section_id: section.section_id,
          title: section.title,
          content: section.content,
          data: section.data,
          updated_at: new Date().toISOString(),
        });
      } else {
        await table.addItem('fcjp6eo88tmo', {
          _uid: currentUserId,
          section_id: section.section_id,
          title: section.title,
          content: section.content,
          data: section.data,
          created_at: new Date().toISOString(),
        });
      }
      toast({ title: 'Success', description: 'About section saved successfully' });
      setEditingAbout(null);
      loadAboutSections();
    } catch (error) {
      console.error('Save about section error:', error);
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save about section',
        variant: 'destructive',
      });
    }
  };

  const deleteAboutSection = async (section: AboutSection) => {
    if (!confirm('Are you sure you want to delete this section?')) return;
    try {
      await table.deleteItem('fcjp6eo88tmo', {
        _uid: section._uid,
        _id: section._id,
      });
      toast({ title: 'Success', description: 'Section deleted' });
      loadAboutSections();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete section',
        variant: 'destructive',
      });
    }
  };

  // Contact Info Management
  const loadContactInfo = async () => {
    try {
      setLoadingContact(true);
      const response = await table.getItems('fcjp6eo39gqo', {
        limit: 100,
      });
      setContactInfo(response.items as ContactInfo[] || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load contact info',
        variant: 'destructive',
      });
    } finally {
      setLoadingContact(false);
    }
  };

  const saveContactInfo = async (contact: Partial<ContactInfo>) => {
    if (!currentUserId) {
      toast({
        title: 'Error',
        description: 'User not authenticated',
        variant: 'destructive',
      });
      return;
    }

    // Validate required fields
    if (!contact.label || !contact.value) {
      toast({
        title: 'Validation Error',
        description: 'Label and value are required',
        variant: 'destructive',
      });
      return;
    }

    try {
      if (contact._id && contact._uid) {
        await table.updateItem('fcjp6eo39gqo', {
          _uid: contact._uid,
          _id: contact._id,
          info_type: contact.info_type,
          label: contact.label,
          value: contact.value,
          icon: contact.icon,
          order: contact.order || 0,
          updated_at: new Date().toISOString(),
        });
      } else {
        await table.addItem('fcjp6eo39gqo', {
          _uid: currentUserId,
          info_type: contact.info_type,
          label: contact.label,
          value: contact.value,
          icon: contact.icon,
          order: contact.order || 0,
          updated_at: new Date().toISOString(),
        });
      }
      toast({ title: 'Success', description: 'Contact info saved successfully' });
      setEditingContact(null);
      loadContactInfo();
    } catch (error) {
      console.error('Save contact info error:', error);
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save contact info',
        variant: 'destructive',
      });
    }
  };

  const deleteContactInfo = async (contact: ContactInfo) => {
    if (!confirm('Are you sure you want to delete this contact info?')) return;
    try {
      await table.deleteItem('fcjp6eo39gqo', {
        _uid: contact._uid,
        _id: contact._id,
      });
      toast({ title: 'Success', description: 'Contact info deleted' });
      loadContactInfo();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete contact info',
        variant: 'destructive',
      });
    }
  };

  // Projects Management
  const loadProjects = async () => {
    try {
      setLoadingProjects(true);
      const response = await table.getItems('fcjzosnzlv5s', {
        sort: '_id',
        order: 'desc',
        limit: 100,
      });
      setProjects(response.items as Project[] || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load projects',
        variant: 'destructive',
      });
    } finally {
      setLoadingProjects(false);
    }
  };

  const saveProject = async (project: Partial<Project>) => {
    console.log('=== SAVING PROJECT ===');
    console.log('Project data:', project);
    console.log('Current user ID:', currentUserId);
    
    if (!currentUserId) {
      toast({
        title: 'Error',
        description: 'User not authenticated',
        variant: 'destructive',
      });
      return;
    }

    // Validate required fields
    if (!project.title || !project.status) {
      toast({
        title: 'Validation Error',
        description: 'Project title and status are required',
        variant: 'destructive',
      });
      return;
    }

    try {
      if (project._id && project._uid) {
        console.log('Updating existing project...');
        await table.updateItem('fcjzosnzlv5s', {
          _uid: project._uid,
          _id: project._id,
          title: project.title,
          description: project.description,
          client_name: project.client_name,
          status: project.status,
          start_date: project.start_date,
          end_date: project.end_date,
          technologies: project.technologies,
          image_url: project.image_url,
          category: project.category,
        });
        console.log('✅ Project updated successfully');
      } else {
        console.log('Creating new project...');
        const result = await table.addItem('fcjzosnzlv5s', {
          _uid: currentUserId,
          title: project.title,
          description: project.description || '',
          client_name: project.client_name || '',
          status: project.status,
          start_date: project.start_date || '',
          end_date: project.end_date || '',
          technologies: project.technologies || '',
          image_url: project.image_url || '',
          category: project.category || '',
        });
        console.log('✅ Project created successfully:', result);
      }
      toast({ title: 'Success', description: 'Project saved successfully' });
      setEditingProject(null);
      loadProjects();
    } catch (error) {
      console.error('❌ Save project error:', error);
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save project',
        variant: 'destructive',
      });
    }
  };

  const deleteProject = async (project: Project) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await table.deleteItem('fcjzosnzlv5s', {
        _uid: project._uid,
        _id: project._id,
      });
      toast({ title: 'Success', description: 'Project deleted' });
      loadProjects();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete project',
        variant: 'destructive',
      });
    }
  };

  // Clients Management
  const loadClients = async () => {
    try {
      setLoadingClients(true);
      const response = await table.getItems('fcjzoso23ri8', {
        limit: 100,
      });
      setClients(response.items as Client[] || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load clients',
        variant: 'destructive',
      });
    } finally {
      setLoadingClients(false);
    }
  };

  const saveClient = async (client: Partial<Client>) => {
    console.log('=== SAVING CLIENT ===');
    console.log('Client data:', client);
    console.log('Current user ID:', currentUserId);
    
    if (!currentUserId) {
      toast({
        title: 'Error',
        description: 'User not authenticated',
        variant: 'destructive',
      });
      return;
    }

    // Validate required fields
    if (!client.name || !client.industry) {
      toast({
        title: 'Validation Error',
        description: 'Client name and industry are required',
        variant: 'destructive',
      });
      return;
    }

    try {
      if (client._id && client._uid) {
        console.log('Updating existing client...');
        await table.updateItem('fcjzoso23ri8', {
          _uid: client._uid,
          _id: client._id,
          name: client.name,
          industry: client.industry,
          logo_url: client.logo_url,
          website: client.website,
          testimonial: client.testimonial,
          testimonial_author: client.testimonial_author,
          testimonial_role: client.testimonial_role,
          partnership_start: client.partnership_start,
          is_featured: client.is_featured,
        });
        console.log('✅ Client updated successfully');
      } else {
        console.log('Creating new client...');
        const result = await table.addItem('fcjzoso23ri8', {
          _uid: currentUserId,
          name: client.name,
          industry: client.industry,
          logo_url: client.logo_url || '',
          website: client.website || '',
          testimonial: client.testimonial || '',
          testimonial_author: client.testimonial_author || '',
          testimonial_role: client.testimonial_role || '',
          partnership_start: client.partnership_start || '',
          is_featured: client.is_featured || 'no',
        });
        console.log('✅ Client created successfully:', result);
      }
      toast({ title: 'Success', description: 'Client saved successfully' });
      setEditingClient(null);
      loadClients();
    } catch (error) {
      console.error('❌ Save client error:', error);
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save client',
        variant: 'destructive',
      });
    }
  };

  const deleteClient = async (client: Client) => {
    if (!confirm('Are you sure you want to delete this client?')) return;
    try {
      await table.deleteItem('fcjzoso23ri8', {
        _uid: client._uid,
        _id: client._id,
      });
      toast({ title: 'Success', description: 'Client deleted' });
      loadClients();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete client',
        variant: 'destructive',
      });
    }
  };

  // Team Members Management
  const loadTeamMembers = async () => {
    try {
      setLoadingTeamMembers(true);
      const response = await table.getItems('fck7eye6qp6o', {
        sort: 'order',
        order: 'asc',
        limit: 100,
      });
      console.log('=== TEAM MEMBERS LOADED ===', response.items);
      setTeamMembers(response.items as TeamMember[]);
    } catch (error) {
      console.error('Failed to load team members:', error);
      toast({
        title: 'Error',
        description: 'Failed to load team members',
        variant: 'destructive',
      });
    } finally {
      setLoadingTeamMembers(false);
    }
  };

  const saveTeamMember = async (member: TeamMember) => {
    // Validation
    if (!member.name?.trim() || !member.position?.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Name and Position are required fields',
        variant: 'destructive',
      });
      return;
    }

    try {
      console.log('=== SAVING TEAM MEMBER ===', member);
      
      if (member._id) {
        // Update existing
        await table.updateItem('fck7eye6qp6o', {
          _uid: member._uid,
          _id: member._id,
          name: member.name,
          position: member.position,
          bio: member.bio || '',
          email: member.email || '',
          phone: member.phone || '',
          photo_url: member.photo_url || '',
          linkedin: member.linkedin || '',
          twitter: member.twitter || '',
          order: member.order || 0,
          status: member.status || 'active',
        });
        toast({ title: 'Success', description: 'Team member updated successfully' });
      } else {
        // Add new - MUST include _uid
        await table.addItem('fck7eye6qp6o', {
          _uid: currentUserId,
          name: member.name,
          position: member.position,
          bio: member.bio || '',
          email: member.email || '',
          phone: member.phone || '',
          photo_url: member.photo_url || '',
          linkedin: member.linkedin || '',
          twitter: member.twitter || '',
          order: member.order || 0,
          status: member.status || 'active',
        });
        toast({ title: 'Success', description: 'Team member added successfully' });
      }
      
      console.log('✓ Team member saved successfully');
      setEditingTeamMember(null);
      loadTeamMembers();
    } catch (error) {
      console.error('Failed to save team member:', error);
      toast({
        title: 'Error',
        description: `Failed to save team member: ${error}`,
        variant: 'destructive',
      });
    }
  };

  const deleteTeamMember = async (member: TeamMember) => {
    if (!confirm('Are you sure you want to delete this team member?')) return;
    try {
      await table.deleteItem('fck7eye6qp6o', {
        _uid: member._uid,
        _id: member._id,
      });
      toast({ title: 'Success', description: 'Team member deleted' });
      loadTeamMembers();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete team member',
        variant: 'destructive',
      });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast({ title: 'Logged Out', description: 'You have been logged out successfully' });
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'new': return 'default';
      case 'contacted': return 'secondary';
      case 'in-progress': return 'default';
      case 'closed': return 'outline';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new': return <AlertCircle className="h-4 w-4" />;
      case 'contacted': return <Mail className="h-4 w-4" />;
      case 'in-progress': return <Clock className="h-4 w-4" />;
      case 'closed': return <CheckCircle2 className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
                <p className="text-sm text-slate-600">Data Drift Management Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <User className="h-4 w-4" />
                  {user?.email}
                </div>
                {isMasterAdmin() && (
                  <Badge variant="default" className="mt-1">
                    <ShieldCheck className="h-3 w-3 mr-1" />
                    Master Admin
                  </Badge>
                )}
              </div>
              <Button variant="outline" onClick={handleLogout} className="gap-2">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="overflow-x-auto">
            <TabsList className="inline-flex w-full min-w-max lg:grid lg:grid-cols-9 gap-2 bg-white p-2 rounded-xl shadow-sm">
              <TabsTrigger value="dashboard" className="flex items-center gap-2 whitespace-nowrap">
                <Shield className="h-4 w-4" />
                <span>Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="inquiries" className="flex items-center gap-2 whitespace-nowrap">
                <MessageSquare className="h-4 w-4" />
                <span>Inquiries</span>
              </TabsTrigger>
              {isMasterAdmin() && (
                <TabsTrigger value="admins" className="flex items-center gap-2 whitespace-nowrap">
                  <Users className="h-4 w-4" />
                  <span>Admins</span>
                </TabsTrigger>
              )}
              <TabsTrigger value="projects" className="flex items-center gap-2 whitespace-nowrap">
                <FolderKanban className="h-4 w-4" />
                <span>Projects</span>
              </TabsTrigger>
              <TabsTrigger value="clients" className="flex items-center gap-2 whitespace-nowrap">
                <Building2 className="h-4 w-4" />
                <span>Clients</span>
              </TabsTrigger>
              <TabsTrigger value="team" className="flex items-center gap-2 whitespace-nowrap">
                <User className="h-4 w-4" />
                <span>Team</span>
              </TabsTrigger>
              <TabsTrigger value="services" className="flex items-center gap-2 whitespace-nowrap">
                <Briefcase className="h-4 w-4" />
                <span>Services</span>
              </TabsTrigger>
              <TabsTrigger value="about" className="flex items-center gap-2 whitespace-nowrap">
                <Info className="h-4 w-4" />
                <span>About</span>
              </TabsTrigger>
              <TabsTrigger value="contact" className="flex items-center gap-2 whitespace-nowrap">
                <Phone className="h-4 w-4" />
                <span>Contact</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Dashboard Overview */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <Card className="border-l-4 border-l-blue-600 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600">Total Inquiries</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-slate-900">{stats.totalInquiries}</div>
                    <MessageSquare className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600">New Inquiries</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-slate-900">{stats.newInquiries}</div>
                    <AlertCircle className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-600 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600">Active Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-slate-900">{stats.totalProjects}</div>
                    <FolderKanban className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-600 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600">Total Clients</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-slate-900">{stats.totalClients}</div>
                    <Building2 className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-cyan-600 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-600">Team Members</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-slate-900">{stats.totalTeamMembers}</div>
                    <Users className="h-8 w-8 text-cyan-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Inquiries */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Inquiries</CardTitle>
                <CardDescription>Latest client inquiries requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                {loadingInquiries ? (
                  <div className="text-center py-8 text-slate-500">Loading inquiries...</div>
                ) : inquiries.slice(0, 5).length === 0 ? (
                  <div className="text-center py-8 text-slate-500">No inquiries yet</div>
                ) : (
                  <div className="space-y-3">
                    {inquiries.slice(0, 5).map((inquiry) => (
                      <div key={inquiry._id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-slate-900">{inquiry.name}</p>
                            <Badge variant={getStatusBadgeVariant(inquiry.status)} className="gap-1">
                              {getStatusIcon(inquiry.status)}
                              {inquiry.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600">{inquiry.email} • {inquiry.service}</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => setActiveTab('inquiries')}>
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Admin Management (Master Only) */}
            {isMasterAdmin() && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5" />
                    Quick Admin Management
                  </CardTitle>
                  <CardDescription>Grant admin access to team members</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        type="email"
                        placeholder="admin@example.com"
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                      />
                      <Button onClick={addAdminUser} className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Admin
                      </Button>
                    </div>
                    <div className="text-sm text-slate-600">
                      Active Admins: {adminUsers.filter(a => a.status === 'active').length}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Inquiries Tab */}
          <TabsContent value="inquiries" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Client Inquiries Management
                </CardTitle>
                <CardDescription>View and manage all client inquiries</CardDescription>
              </CardHeader>
              <CardContent>
                {loadingInquiries ? (
                  <div className="text-center py-12 text-slate-500">Loading inquiries...</div>
                ) : inquiries.length === 0 ? (
                  <div className="text-center py-12">
                    <MessageSquare className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No inquiries yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {inquiries.map((inquiry) => (
                      <Card key={inquiry._id} className="border-l-4 border-l-blue-600 hover:shadow-md transition-shadow">
                        <CardContent className="pt-6">
                          <div className="space-y-4">
                            <div className="flex justify-between items-start">
                              <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-3">
                                  <h3 className="font-bold text-lg text-slate-900">{inquiry.name}</h3>
                                  <Badge variant={getStatusBadgeVariant(inquiry.status)} className="gap-1">
                                    {getStatusIcon(inquiry.status)}
                                    {inquiry.status}
                                  </Badge>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                                  <div className="flex items-center gap-2 text-slate-600">
                                    <Mail className="h-4 w-4" />
                                    {inquiry.email}
                                  </div>
                                  <div className="flex items-center gap-2 text-slate-600">
                                    <Phone className="h-4 w-4" />
                                    {inquiry.phone}
                                  </div>
                                  {inquiry.company && (
                                    <div className="flex items-center gap-2 text-slate-600">
                                      <Building2 className="h-4 w-4" />
                                      {inquiry.company}
                                    </div>
                                  )}
                                  <div className="flex items-center gap-2 text-slate-600">
                                    <Briefcase className="h-4 w-4" />
                                    {inquiry.service}
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-slate-50 p-4 rounded-lg">
                              <p className="text-sm font-medium text-slate-700 mb-2">Message:</p>
                              <p className="text-slate-600">{inquiry.message}</p>
                            </div>

                            <div className="flex items-center gap-3 pt-2">
                              <Select
                                value={inquiry.status}
                                onValueChange={(value) => updateInquiryStatus(inquiry, value)}
                              >
                                <SelectTrigger className="w-[180px]">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="new">New</SelectItem>
                                  <SelectItem value="contacted">Contacted</SelectItem>
                                  <SelectItem value="in-progress">In Progress</SelectItem>
                                  <SelectItem value="closed">Closed</SelectItem>
                                </SelectContent>
                              </Select>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteInquiry(inquiry)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Users Tab (Master Admin Only) */}
          {isMasterAdmin() && (
            <TabsContent value="admins" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Admin User Management
                  </CardTitle>
                  <CardDescription>Grant and revoke admin access for team members</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Add New Admin */}
                  <div className="mb-6 p-4 bg-slate-50 rounded-lg">
                    <h3 className="text-sm font-semibold text-slate-900 mb-3">Grant Admin Access</h3>
                    <div className="flex gap-2">
                      <Input
                        type="email"
                        placeholder="Enter email address"
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addAdminUser()}
                        className="flex-1"
                      />
                      <Button 
                        onClick={addAdminUser} 
                        disabled={!newAdminEmail || loadingAdmins}
                        className="gap-2"
                      >
                        <Plus className="h-4 w-4" />
                        Add Admin
                      </Button>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      New admins will receive an OTP to their email for login access
                    </p>
                  </div>

                  {/* Admin Users List */}
                  {loadingAdmins ? (
                    <div className="text-center py-12 text-slate-500">Loading admin users...</div>
                  ) : adminUsers.length === 0 ? (
                    <div className="text-center py-12">
                      <Users className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                      <p className="text-slate-500">No admin users yet</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {adminUsers.map((admin) => (
                        <Card key={admin._id} className={`border-l-4 ${
                          admin.status === 'active' ? 'border-l-green-600' : 'border-l-red-600'
                        } hover:shadow-md transition-shadow`}>
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1 space-y-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-semibold">
                                    {admin.email.charAt(0).toUpperCase()}
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <p className="font-semibold text-slate-900">{admin.email}</p>
                                      {admin.email === 'biran8062@gmail.com' && (
                                        <Badge variant="default" className="gap-1">
                                          <ShieldCheck className="h-3 w-3" />
                                          Master Admin
                                        </Badge>
                                      )}
                                      <Badge 
                                        variant={admin.status === 'active' ? 'default' : 'secondary'}
                                        className={admin.status === 'active' ? 'bg-green-600' : 'bg-red-600'}
                                      >
                                        {admin.status === 'active' ? (
                                          <>
                                            <CheckCircle2 className="h-3 w-3 mr-1" />
                                            Active
                                          </>
                                        ) : (
                                          <>
                                            <X className="h-3 w-3 mr-1" />
                                            Revoked
                                          </>
                                        )}
                                      </Badge>
                                    </div>
                                    <p className="text-sm text-slate-600 capitalize">{admin.role}</p>
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                  <div className="flex items-center gap-2 text-slate-600">
                                    <User className="h-4 w-4" />
                                    <span>Granted by: {admin.granted_by}</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-slate-600">
                                    <Clock className="h-4 w-4" />
                                    <span>
                                      {admin.created_at 
                                        ? new Date(admin.created_at).toLocaleDateString() 
                                        : 'N/A'}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              {admin.email !== 'biran8062@gmail.com' && admin.status === 'active' && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => revokeAdminAccess(admin)}
                                  className="text-red-600 hover:text-red-700 hover:bg-red-50 gap-2"
                                >
                                  <Trash2 className="h-4 w-4" />
                                  Revoke Access
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {/* Summary Stats */}
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-blue-900">
                          {adminUsers.length}
                        </p>
                        <p className="text-sm text-blue-700">Total Admins</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-900">
                          {adminUsers.filter(a => a.status === 'active').length}
                        </p>
                        <p className="text-sm text-green-700">Active</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-red-900">
                          {adminUsers.filter(a => a.status === 'revoked').length}
                        </p>
                        <p className="text-sm text-red-700">Revoked</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-purple-900">1</p>
                        <p className="text-sm text-purple-700">Master Admin</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <FolderKanban className="h-5 w-5" />
                      Projects Portfolio
                    </CardTitle>
                    <CardDescription>Manage your company projects</CardDescription>
                  </div>
                  {!editingProject && (
                    <Button onClick={() => setEditingProject({ 
                      _id: '', 
                      _uid: '',
                      title: '', 
                      description: '', 
                      client_name: '',
                      status: 'planning',
                      start_date: '',
                      end_date: '',
                      technologies: '[]',
                      image_url: '',
                      category: 'web-development'
                    })} className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Project
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editingProject ? (
                  <div className="space-y-4 bg-slate-50 p-6 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">
                        {editingProject._id ? 'Edit Project' : 'New Project'}
                      </h3>
                      <Button variant="ghost" size="sm" onClick={() => setEditingProject(null)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Project Title *</Label>
                        <Input
                          value={editingProject.title}
                          onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                          placeholder="Enter project title"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Client Name *</Label>
                        <Input
                          value={editingProject.client_name}
                          onChange={(e) => setEditingProject({ ...editingProject, client_name: e.target.value })}
                          placeholder="Enter client name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Status *</Label>
                        <Select 
                          value={editingProject.status} 
                          onValueChange={(value) => setEditingProject({ ...editingProject, status: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="planning">Planning</SelectItem>
                            <SelectItem value="in-progress">In Progress</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="on-hold">On Hold</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Category *</Label>
                        <Input
                          value={editingProject.category}
                          onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                          placeholder="e.g., web-development"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Start Date</Label>
                        <Input
                          type="date"
                          value={editingProject.start_date}
                          onChange={(e) => setEditingProject({ ...editingProject, start_date: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>End Date</Label>
                        <Input
                          type="date"
                          value={editingProject.end_date}
                          onChange={(e) => setEditingProject({ ...editingProject, end_date: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Description *</Label>
                      <Textarea
                        value={editingProject.description}
                        onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                        rows={4}
                        placeholder="Describe the project..."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Technologies (JSON array)</Label>
                      <Input
                        value={editingProject.technologies}
                        onChange={(e) => setEditingProject({ ...editingProject, technologies: e.target.value })}
                        placeholder='["React", "Node.js", "MongoDB"]'
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Image URL</Label>
                      <Input
                        value={editingProject.image_url}
                        onChange={(e) => setEditingProject({ ...editingProject, image_url: e.target.value })}
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button onClick={() => saveProject(editingProject)} className="gap-2">
                        <Save className="h-4 w-4" />
                        Save Project
                      </Button>
                      <Button variant="outline" onClick={() => setEditingProject(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : loadingProjects ? (
                  <div className="text-center py-12 text-slate-500">Loading projects...</div>
                ) : projects.length === 0 ? (
                  <div className="text-center py-12">
                    <FolderKanban className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No projects yet. Click "Add Project" to get started.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map((project) => (
                      <Card key={project._id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="pt-6">
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-lg text-slate-900">{project.title}</h3>
                                <p className="text-sm text-slate-600">{project.client_name}</p>
                              </div>
                              <Badge>{project.status}</Badge>
                            </div>
                            <p className="text-sm text-slate-600 line-clamp-2">{project.description}</p>
                            {project.start_date && (
                              <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Calendar className="h-4 w-4" />
                                {new Date(project.start_date).toLocaleDateString()}
                              </div>
                            )}
                            <div className="flex gap-2 pt-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setEditingProject(project)}
                                className="gap-2"
                              >
                                <Edit className="h-4 w-4" />
                                Edit
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteProject(project)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Clients Tab */}
          <TabsContent value="clients" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Building2 className="h-5 w-5" />
                      Clients & Testimonials
                    </CardTitle>
                    <CardDescription>Manage your client relationships</CardDescription>
                  </div>
                  {!editingClient && (
                    <Button onClick={() => setEditingClient({ 
                      _id: '', 
                      _uid: '',
                      name: '', 
                      industry: '', 
                      logo_url: '',
                      website: '',
                      testimonial: '',
                      testimonial_author: '',
                      testimonial_role: '',
                      partnership_start: '',
                      is_featured: 'no'
                    })} className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Client
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editingClient ? (
                  <div className="space-y-4 bg-slate-50 p-6 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">
                        {editingClient._id ? 'Edit Client' : 'New Client'}
                      </h3>
                      <Button variant="ghost" size="sm" onClick={() => setEditingClient(null)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Client Name *</Label>
                        <Input
                          value={editingClient.name}
                          onChange={(e) => setEditingClient({ ...editingClient, name: e.target.value })}
                          placeholder="Enter client name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Industry *</Label>
                        <Input
                          value={editingClient.industry}
                          onChange={(e) => setEditingClient({ ...editingClient, industry: e.target.value })}
                          placeholder="e.g., Technology, Healthcare"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Logo URL</Label>
                        <Input
                          value={editingClient.logo_url}
                          onChange={(e) => setEditingClient({ ...editingClient, logo_url: e.target.value })}
                          placeholder="https://example.com/logo.png"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Website</Label>
                        <Input
                          value={editingClient.website}
                          onChange={(e) => setEditingClient({ ...editingClient, website: e.target.value })}
                          placeholder="https://clientwebsite.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Partnership Start</Label>
                        <Input
                          type="date"
                          value={editingClient.partnership_start}
                          onChange={(e) => setEditingClient({ ...editingClient, partnership_start: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Featured Client</Label>
                        <Select 
                          value={editingClient.is_featured} 
                          onValueChange={(value) => setEditingClient({ ...editingClient, is_featured: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="yes">Yes</SelectItem>
                            <SelectItem value="no">No</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Testimonial</Label>
                      <Textarea
                        value={editingClient.testimonial}
                        onChange={(e) => setEditingClient({ ...editingClient, testimonial: e.target.value })}
                        rows={3}
                        placeholder="Client testimonial..."
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Testimonial Author</Label>
                        <Input
                          value={editingClient.testimonial_author}
                          onChange={(e) => setEditingClient({ ...editingClient, testimonial_author: e.target.value })}
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Author Role</Label>
                        <Input
                          value={editingClient.testimonial_role}
                          onChange={(e) => setEditingClient({ ...editingClient, testimonial_role: e.target.value })}
                          placeholder="CEO, Company Name"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button onClick={() => saveClient(editingClient)} className="gap-2">
                        <Save className="h-4 w-4" />
                        Save Client
                      </Button>
                      <Button variant="outline" onClick={() => setEditingClient(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : loadingClients ? (
                  <div className="text-center py-12 text-slate-500">Loading clients...</div>
                ) : clients.length === 0 ? (
                  <div className="text-center py-12">
                    <Building2 className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No clients yet. Click "Add Client" to get started.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {clients.map((client) => (
                      <Card key={client._id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="pt-6">
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-lg text-slate-900">{client.name}</h3>
                                <p className="text-sm text-slate-600">{client.industry}</p>
                              </div>
                              {client.is_featured === 'yes' && (
                                <Badge variant="default">Featured</Badge>
                              )}
                            </div>
                            {client.website && (
                              <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Globe className="h-4 w-4" />
                                <a href={client.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                  {client.website}
                                </a>
                              </div>
                            )}
                            {client.testimonial && (
                              <div className="bg-slate-100 p-3 rounded-lg text-sm text-slate-600 italic">
                                "{client.testimonial.substring(0, 100)}{client.testimonial.length > 100 ? '...' : ''}"
                              </div>
                            )}
                            <div className="flex gap-2 pt-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setEditingClient(client)}
                                className="gap-2"
                              >
                                <Edit className="h-4 w-4" />
                                Edit
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteClient(client)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Team Members Tab */}
          <TabsContent value="team" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Team Members
                    </CardTitle>
                    <CardDescription>Manage your company team</CardDescription>
                  </div>
                  {!editingTeamMember && (
                    <Button onClick={() => setEditingTeamMember({ 
                      _id: '', 
                      _uid: '',
                      name: '', 
                      position: '', 
                      bio: '',
                      email: '',
                      phone: '',
                      photo_url: '',
                      linkedin: '',
                      twitter: '',
                      order: 0,
                      status: 'active'
                    })} className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Team Member
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editingTeamMember ? (
                  <div className="space-y-4 bg-slate-50 p-6 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">
                        {editingTeamMember._id ? 'Edit Team Member' : 'New Team Member'}
                      </h3>
                      <Button variant="ghost" size="sm" onClick={() => setEditingTeamMember(null)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Full Name *</Label>
                        <Input
                          value={editingTeamMember.name}
                          onChange={(e) => setEditingTeamMember({ ...editingTeamMember, name: e.target.value })}
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Position *</Label>
                        <Input
                          value={editingTeamMember.position}
                          onChange={(e) => setEditingTeamMember({ ...editingTeamMember, position: e.target.value })}
                          placeholder="e.g., CEO, Lead Developer"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Email</Label>
                        <Input
                          type="email"
                          value={editingTeamMember.email}
                          onChange={(e) => setEditingTeamMember({ ...editingTeamMember, email: e.target.value })}
                          placeholder="john@datadrift.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Phone</Label>
                        <Input
                          value={editingTeamMember.phone}
                          onChange={(e) => setEditingTeamMember({ ...editingTeamMember, phone: e.target.value })}
                          placeholder="+977 9807102898"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Photo URL</Label>
                        <Input
                          value={editingTeamMember.photo_url}
                          onChange={(e) => setEditingTeamMember({ ...editingTeamMember, photo_url: e.target.value })}
                          placeholder="https://images.unsplash.com/photo-..."
                        />
                        <p className="text-xs text-slate-500">Use Unsplash or uploaded image URL</p>
                      </div>
                      <div className="space-y-2">
                        <Label>Display Order</Label>
                        <Input
                          type="number"
                          value={editingTeamMember.order}
                          onChange={(e) => setEditingTeamMember({ ...editingTeamMember, order: parseInt(e.target.value) || 0 })}
                          placeholder="0"
                        />
                        <p className="text-xs text-slate-500">Lower numbers appear first</p>
                      </div>
                      <div className="space-y-2">
                        <Label>LinkedIn Profile</Label>
                        <Input
                          value={editingTeamMember.linkedin}
                          onChange={(e) => setEditingTeamMember({ ...editingTeamMember, linkedin: e.target.value })}
                          placeholder="https://linkedin.com/in/username"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Twitter/X Profile</Label>
                        <Input
                          value={editingTeamMember.twitter}
                          onChange={(e) => setEditingTeamMember({ ...editingTeamMember, twitter: e.target.value })}
                          placeholder="https://twitter.com/username"
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label>Status</Label>
                        <Select 
                          value={editingTeamMember.status} 
                          onValueChange={(value) => setEditingTeamMember({ ...editingTeamMember, status: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Bio / Description</Label>
                      <Textarea
                        value={editingTeamMember.bio}
                        onChange={(e) => setEditingTeamMember({ ...editingTeamMember, bio: e.target.value })}
                        rows={4}
                        placeholder="Brief biography or description of the team member..."
                      />
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button onClick={() => saveTeamMember(editingTeamMember)} className="gap-2">
                        <Save className="h-4 w-4" />
                        Save Team Member
                      </Button>
                      <Button variant="outline" onClick={() => setEditingTeamMember(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : loadingTeamMembers ? (
                  <div className="text-center py-12 text-slate-500">Loading team members...</div>
                ) : teamMembers.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No team members yet. Click "Add Team Member" to get started.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {teamMembers.map((member) => (
                      <Card key={member._id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="pt-6">
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              {member.photo_url ? (
                                <img 
                                  src={member.photo_url} 
                                  alt={member.name}
                                  className="w-16 h-16 rounded-full object-cover"
                                />
                              ) : (
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl">
                                  {member.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                                </div>
                              )}
                              <div className="flex-1">
                                <h3 className="font-bold text-lg text-slate-900">{member.name}</h3>
                                <p className="text-sm text-slate-600">{member.position}</p>
                                <Badge variant={member.status === 'active' ? 'default' : 'secondary'} className="mt-1">
                                  {member.status}
                                </Badge>
                              </div>
                            </div>
                            {member.bio && (
                              <p className="text-sm text-slate-600 line-clamp-2">{member.bio}</p>
                            )}
                            {(member.email || member.phone) && (
                              <div className="space-y-1 text-sm text-slate-500">
                                {member.email && (
                                  <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4" />
                                    <span className="truncate">{member.email}</span>
                                  </div>
                                )}
                                {member.phone && (
                                  <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4" />
                                    <span>{member.phone}</span>
                                  </div>
                                )}
                              </div>
                            )}
                            <div className="flex gap-2 pt-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setEditingTeamMember(member)}
                                className="gap-2 flex-1"
                              >
                                <Edit className="h-4 w-4" />
                                Edit
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteTeamMember(member)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5" />
                      Services Content Management
                    </CardTitle>
                    <CardDescription>Edit your service offerings</CardDescription>
                  </div>
                  {!editingService && (
                    <Button onClick={() => setEditingService({ 
                      _id: '', 
                      _uid: '',
                      service_id: '',
                      title: '', 
                      description: '', 
                      icon: 'Code',
                      features: '[]',
                      order: 0,
                      status: 'active'
                    })} className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Service
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editingService ? (
                  <div className="space-y-4 bg-slate-50 p-6 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">
                        {editingService._id ? 'Edit Service' : 'New Service'}
                      </h3>
                      <Button variant="ghost" size="sm" onClick={() => setEditingService(null)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Service ID *</Label>
                        <Input
                          value={editingService.service_id}
                          onChange={(e) => setEditingService({ ...editingService, service_id: e.target.value })}
                          placeholder="e.g., it-consulting"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Title *</Label>
                        <Input
                          value={editingService.title}
                          onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                          placeholder="Service title"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Icon (Lucide name)</Label>
                        <Input
                          value={editingService.icon}
                          onChange={(e) => setEditingService({ ...editingService, icon: e.target.value })}
                          placeholder="e.g., Code, Database"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Display Order</Label>
                        <Input
                          type="number"
                          value={editingService.order}
                          onChange={(e) => setEditingService({ ...editingService, order: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Status</Label>
                        <Select 
                          value={editingService.status} 
                          onValueChange={(value) => setEditingService({ ...editingService, status: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Description *</Label>
                      <Textarea
                        value={editingService.description}
                        onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                        rows={3}
                        placeholder="Service description..."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Features (JSON array)</Label>
                      <Textarea
                        value={editingService.features}
                        onChange={(e) => setEditingService({ ...editingService, features: e.target.value })}
                        rows={4}
                        placeholder='["Feature 1", "Feature 2", "Feature 3"]'
                      />
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button onClick={() => saveService(editingService)} className="gap-2">
                        <Save className="h-4 w-4" />
                        Save Service
                      </Button>
                      <Button variant="outline" onClick={() => setEditingService(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : loadingServices ? (
                  <div className="text-center py-12 text-slate-500">Loading services...</div>
                ) : services.length === 0 ? (
                  <div className="text-center py-12">
                    <Briefcase className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No services yet. Click "Add Service" to get started.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {services.map((service) => (
                      <Card key={service._id} className="border-l-4 border-l-purple-600">
                        <CardContent className="pt-6">
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-lg text-slate-900">{service.title}</h3>
                                <p className="text-sm text-slate-600">{service.service_id}</p>
                              </div>
                              <Badge variant={service.status === 'active' ? 'default' : 'secondary'}>
                                {service.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-slate-600">{service.description}</p>
                            <div className="flex gap-2 pt-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setEditingService(service)}
                                className="gap-2"
                              >
                                <Edit className="h-4 w-4" />
                                Edit
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteService(service)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Info className="h-5 w-5" />
                      About Page Content Management
                    </CardTitle>
                    <CardDescription>Edit your about page sections</CardDescription>
                  </div>
                  {!editingAbout && (
                    <Button onClick={() => setEditingAbout({ 
                      _id: '', 
                      _uid: '',
                      section_id: '',
                      title: '', 
                      content: '',
                      data: '{}'
                    })} className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Section
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editingAbout ? (
                  <div className="space-y-4 bg-slate-50 p-6 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">
                        {editingAbout._id ? 'Edit Section' : 'New Section'}
                      </h3>
                      <Button variant="ghost" size="sm" onClick={() => setEditingAbout(null)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Section ID *</Label>
                        <Input
                          value={editingAbout.section_id}
                          onChange={(e) => setEditingAbout({ ...editingAbout, section_id: e.target.value })}
                          placeholder="e.g., hero, mission, values"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Title *</Label>
                        <Input
                          value={editingAbout.title}
                          onChange={(e) => setEditingAbout({ ...editingAbout, title: e.target.value })}
                          placeholder="Section title"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Content *</Label>
                        <Textarea
                          value={editingAbout.content}
                          onChange={(e) => setEditingAbout({ ...editingAbout, content: e.target.value })}
                          rows={5}
                          placeholder="Section content..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Additional Data (JSON)</Label>
                        <Textarea
                          value={editingAbout.data}
                          onChange={(e) => setEditingAbout({ ...editingAbout, data: e.target.value })}
                          rows={4}
                          placeholder='{"key": "value"}'
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button onClick={() => saveAboutSection(editingAbout)} className="gap-2">
                        <Save className="h-4 w-4" />
                        Save Section
                      </Button>
                      <Button variant="outline" onClick={() => setEditingAbout(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : loadingAbout ? (
                  <div className="text-center py-12 text-slate-500">Loading sections...</div>
                ) : aboutSections.length === 0 ? (
                  <div className="text-center py-12">
                    <Info className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No sections yet. Click "Add Section" to get started.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {aboutSections.map((section) => (
                      <Card key={section._id} className="border-l-4 border-l-blue-600">
                        <CardContent className="pt-6">
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-lg text-slate-900">{section.title}</h3>
                                <p className="text-sm text-slate-600">{section.section_id}</p>
                              </div>
                            </div>
                            <p className="text-sm text-slate-600 line-clamp-3">{section.content}</p>
                            <div className="flex gap-2 pt-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setEditingAbout(section)}
                                className="gap-2"
                              >
                                <Edit className="h-4 w-4" />
                                Edit
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteAboutSection(section)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Phone className="h-5 w-5" />
                      Contact Information Management
                    </CardTitle>
                    <CardDescription>Edit your contact details</CardDescription>
                  </div>
                  {!editingContact && (
                    <Button onClick={() => setEditingContact({ 
                      _id: '', 
                      _uid: '',
                      info_type: 'email',
                      label: '', 
                      value: '',
                      icon: 'Mail',
                      order: 0
                    })} className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Contact Info
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {editingContact ? (
                  <div className="space-y-4 bg-slate-50 p-6 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">
                        {editingContact._id ? 'Edit Contact Info' : 'New Contact Info'}
                      </h3>
                      <Button variant="ghost" size="sm" onClick={() => setEditingContact(null)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Type *</Label>
                        <Select 
                          value={editingContact.info_type} 
                          onValueChange={(value) => setEditingContact({ ...editingContact, info_type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="phone">Phone</SelectItem>
                            <SelectItem value="address">Address</SelectItem>
                            <SelectItem value="social">Social Media</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Label *</Label>
                        <Input
                          value={editingContact.label}
                          onChange={(e) => setEditingContact({ ...editingContact, label: e.target.value })}
                          placeholder="e.g., Email Us, Call Us"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Icon (Lucide name)</Label>
                        <Input
                          value={editingContact.icon}
                          onChange={(e) => setEditingContact({ ...editingContact, icon: e.target.value })}
                          placeholder="e.g., Mail, Phone, MapPin"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Display Order</Label>
                        <Input
                          type="number"
                          value={editingContact.order}
                          onChange={(e) => setEditingContact({ ...editingContact, order: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Value *</Label>
                      <Input
                        value={editingContact.value}
                        onChange={(e) => setEditingContact({ ...editingContact, value: e.target.value })}
                        placeholder="Contact value (email, phone, address, etc.)"
                      />
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button onClick={() => saveContactInfo(editingContact)} className="gap-2">
                        <Save className="h-4 w-4" />
                        Save Contact Info
                      </Button>
                      <Button variant="outline" onClick={() => setEditingContact(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : loadingContact ? (
                  <div className="text-center py-12 text-slate-500">Loading contact info...</div>
                ) : contactInfo.length === 0 ? (
                  <div className="text-center py-12">
                    <Phone className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">No contact info yet. Click "Add Contact Info" to get started.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {contactInfo.map((contact) => (
                      <Card key={contact._id} className="border-l-4 border-l-green-600">
                        <CardContent className="pt-6">
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-lg text-slate-900">{contact.label}</h3>
                                <p className="text-sm text-slate-600">{contact.info_type}</p>
                              </div>
                            </div>
                            <p className="text-sm text-slate-600">{contact.value}</p>
                            <div className="flex gap-2 pt-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setEditingContact(contact)}
                                className="gap-2"
                              >
                                <Edit className="h-4 w-4" />
                                Edit
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteContactInfo(contact)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
