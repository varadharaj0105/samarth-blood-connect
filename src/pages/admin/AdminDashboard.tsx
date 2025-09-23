import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Users, 
  MessageSquare, 
  Heart, 
  TrendingUp, 
  Search, 
  Edit, 
  Trash2, 
  LogOut,
  Download,
  Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [bloodGroupFilter, setBloodGroupFilter] = useState("");

  // Check if admin is logged in
  useEffect(() => {
    if (!localStorage.getItem("isAdminLoggedIn")) {
      navigate("/admin");
    }
  }, [navigate]);

  // Mock data - In real app, this would come from API
  const dashboardStats = [
    { title: "Total Donors", value: "1,234", change: "+12%", icon: Users, color: "text-blue-500" },
    { title: "Active Donors", value: "856", change: "+8%", icon: Heart, color: "text-red-500" },
    { title: "Messages", value: "89", change: "+24%", icon: MessageSquare, color: "text-green-500" },
    { title: "This Month", value: "156", change: "+18%", icon: TrendingUp, color: "text-purple-500" },
  ];

  const mockDonors = [
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      bloodGroup: "O+",
      location: "New York, NY",
      availability: "Weekdays",
      registeredDate: "2024-01-15",
      totalDonations: 12
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 (555) 234-5678",
      bloodGroup: "A-",
      location: "Los Angeles, CA",
      availability: "Anytime",
      registeredDate: "2024-02-20",
      totalDonations: 8
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "m.brown@email.com",
      phone: "+1 (555) 345-6789",
      bloodGroup: "B+",
      location: "Chicago, IL",
      availability: "Weekends",
      registeredDate: "2024-01-30",
      totalDonations: 15
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily.davis@email.com",
      phone: "+1 (555) 456-7890",
      bloodGroup: "O-",
      location: "Houston, TX",
      availability: "Emergency Only",
      registeredDate: "2024-02-10",
      totalDonations: 20
    }
  ];

  const mockMessages = [
    {
      id: 1,
      name: "Robert Wilson",
      email: "robert.w@email.com",
      subject: "Question about donation process",
      message: "Hi, I'm interested in becoming a blood donor but have some questions about the process...",
      timestamp: "2024-02-25 10:30 AM",
      status: "Unread"
    },
    {
      id: 2,
      name: "Lisa Chen",
      email: "lisa.chen@email.com",
      subject: "Emergency blood request",
      message: "Urgent: Need O- blood type for my father who is in the hospital...",
      timestamp: "2024-02-25 09:15 AM",
      status: "Read"
    },
    {
      id: 3,
      name: "David Martinez",
      email: "d.martinez@email.com",
      subject: "Donation appointment",
      message: "I would like to schedule a donation appointment for next week...",
      timestamp: "2024-02-24 03:45 PM",
      status: "Replied"
    }
  ];

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const filteredDonors = mockDonors.filter(donor => {
    const matchesSearch = donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donor.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBloodGroup = !bloodGroupFilter || donor.bloodGroup === bloodGroupFilter;
    return matchesSearch && matchesBloodGroup;
  });

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    navigate("/admin");
  };

  const handleDeleteDonor = (donorId: number) => {
    // In real app, this would call API to delete donor
    toast({
      title: "Donor Deleted",
      description: "Donor has been removed from the system.",
    });
  };

  const handleDeleteMessage = (messageId: number) => {
    // In real app, this would call API to delete message
    toast({
      title: "Message Deleted",
      description: "Message has been removed.",
    });
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "Anytime": return "bg-green-100 text-green-800";
      case "Emergency Only": return "bg-red-100 text-red-800";
      case "Weekdays": return "bg-blue-100 text-blue-800";
      case "Weekends": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getMessageStatusColor = (status: string) => {
    switch (status) {
      case "Unread": return "bg-red-100 text-red-800";
      case "Read": return "bg-blue-100 text-blue-800";
      case "Replied": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-warm-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-warm-gray">Manage donors and messages</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="flex items-center"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => (
            <Card key={index} className="blood-card">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-warm-gray">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-green-600">{stat.change} from last month</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="donors" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="donors">Manage Donors</TabsTrigger>
            <TabsTrigger value="messages">Manage Messages</TabsTrigger>
          </TabsList>

          {/* Donors Tab */}
          <TabsContent value="donors">
            <Card className="blood-card">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-primary flex items-center">
                    <Users className="mr-2 h-5 w-5" />
                    Donor Management
                  </CardTitle>
                  <Button className="btn-blood">
                    <Download className="mr-2 h-4 w-4" />
                    Export Data
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Search and Filters */}
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-warm-gray" />
                    <Input
                      placeholder="Search donors..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Blood Group" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Blood Groups</SelectItem>
                      {bloodGroups.map(group => (
                        <SelectItem key={group} value={group}>{group}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    More Filters
                  </Button>
                </div>

                {/* Donors Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Blood Group</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Availability</TableHead>
                        <TableHead>Donations</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredDonors.map((donor) => (
                        <TableRow key={donor.id}>
                          <TableCell className="font-medium">{donor.name}</TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div>{donor.email}</div>
                              <div className="text-warm-gray">{donor.phone}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-primary text-primary-foreground">
                              {donor.bloodGroup}
                            </Badge>
                          </TableCell>
                          <TableCell>{donor.location}</TableCell>
                          <TableCell>
                            <Badge className={getAvailabilityColor(donor.availability)}>
                              {donor.availability}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div className="font-medium">{donor.totalDonations}</div>
                              <div className="text-warm-gray">donations</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleDeleteDonor(donor.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages">
            <Card className="blood-card">
              <CardHeader>
                <CardTitle className="text-primary flex items-center">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Message Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockMessages.map((message) => (
                    <Card key={message.id} className="border border-border">
                      <CardContent className="pt-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-semibold text-foreground">{message.name}</h4>
                            <p className="text-sm text-warm-gray">{message.email}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getMessageStatusColor(message.status)}>
                              {message.status}
                            </Badge>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleDeleteMessage(message.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <h5 className="font-medium text-foreground mb-2">{message.subject}</h5>
                        <p className="text-warm-gray text-sm mb-3">{message.message}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-warm-gray">{message.timestamp}</span>
                          <Button size="sm" className="btn-blood">
                            Reply
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;