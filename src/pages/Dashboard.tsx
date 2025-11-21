import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { 
  Users, 
  MessageSquare, 
  Target, 
  Bell, 
  Search,
  TrendingUp,
  Calendar,
  Award,
  LogOut
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Navigation */}
      <nav className="border-b border-border bg-card sticky top-0 z-50 shadow-soft">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-hero flex items-center justify-center">
              <span className="text-xl font-bold text-primary-foreground">RL</span>
            </div>
            <span className="text-xl font-bold text-foreground">RAMAIAH LINK</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full text-[10px] flex items-center justify-center text-accent-foreground">
                3
              </span>
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Sidebar - Profile */}
          <div className="lg:col-span-3">
            <Card className="shadow-soft sticky top-24">
              <CardHeader className="text-center pb-4">
                <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary/20">
                  <AvatarFallback className="text-2xl bg-gradient-hero text-primary-foreground">
                    JD
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-xl">John Doe</CardTitle>
                <CardDescription>Computer Science Student</CardDescription>
                <Badge className="mt-2 bg-secondary">Verified Student</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">React</Badge>
                    <Badge variant="outline">Python</Badge>
                    <Badge variant="outline">AI/ML</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2">Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Software Dev</Badge>
                    <Badge variant="outline">Data Science</Badge>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* Stats */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                icon={<Users className="h-5 w-5" />}
                label="Connections"
                value="24"
                color="primary"
              />
              <StatsCard
                icon={<MessageSquare className="h-5 w-5" />}
                label="Active Chats"
                value="8"
                color="secondary"
              />
              <StatsCard
                icon={<Target className="h-5 w-5" />}
                label="Mentorship Sessions"
                value="12"
                color="accent"
              />
              <StatsCard
                icon={<Award className="h-5 w-5" />}
                label="Opportunities"
                value="5"
                color="primary"
              />
            </div>

            {/* Find Mentors */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Find Mentors
                </CardTitle>
                <CardDescription>
                  Connect with experienced alumni in your field
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by skills, department, or interests..."
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <MentorCard
                    name="Dr. Priya Sharma"
                    role="Senior Software Engineer"
                    company="Tech Corp"
                    skills={["React", "Node.js", "Cloud"]}
                    availability="Available"
                  />
                  <MentorCard
                    name="Rajesh Kumar"
                    role="Data Scientist"
                    company="Data Insights"
                    skills={["Python", "ML", "Analytics"]}
                    availability="Limited"
                  />
                  <MentorCard
                    name="Sarah Johnson"
                    role="Product Manager"
                    company="Innovation Labs"
                    skills={["Product", "Strategy", "UX"]}
                    availability="Available"
                  />
                  <MentorCard
                    name="Amit Patel"
                    role="AI Researcher"
                    company="AI Solutions"
                    skills={["AI", "Deep Learning", "Research"]}
                    availability="Available"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ActivityItem
                    icon={<Calendar className="h-4 w-4" />}
                    text="Mentorship session scheduled with Dr. Priya Sharma"
                    time="2 hours ago"
                  />
                  <ActivityItem
                    icon={<MessageSquare className="h-4 w-4" />}
                    text="New message from Rajesh Kumar"
                    time="5 hours ago"
                  />
                  <ActivityItem
                    icon={<Award className="h-4 w-4" />}
                    text="New internship opportunity posted"
                    time="1 day ago"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatsCard = ({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) => (
  <Card className="shadow-soft hover:shadow-medium transition-all">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-xl bg-${color}/10 flex items-center justify-center text-${color}`}>
          {icon}
        </div>
      </div>
    </CardContent>
  </Card>
);

const MentorCard = ({ 
  name, 
  role, 
  company, 
  skills, 
  availability 
}: { 
  name: string; 
  role: string; 
  company: string; 
  skills: string[]; 
  availability: string;
}) => (
  <Card className="shadow-soft hover:shadow-medium transition-all">
    <CardContent className="p-6">
      <div className="flex items-start justify-between mb-4">
        <Avatar className="w-12 h-12">
          <AvatarFallback className="bg-gradient-hero text-primary-foreground">
            {name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <Badge variant={availability === "Available" ? "default" : "secondary"} className="text-xs">
          {availability}
        </Badge>
      </div>
      <h4 className="font-semibold mb-1">{name}</h4>
      <p className="text-sm text-muted-foreground mb-1">{role}</p>
      <p className="text-xs text-muted-foreground mb-3">{company}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {skills.map((skill) => (
          <Badge key={skill} variant="outline" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>
      <Button size="sm" className="w-full bg-gradient-hero">
        Connect
      </Button>
    </CardContent>
  </Card>
);

const ActivityItem = ({ icon, text, time }: { icon: React.ReactNode; text: string; time: string }) => (
  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium">{text}</p>
      <p className="text-xs text-muted-foreground mt-1">{time}</p>
    </div>
  </div>
);

export default Dashboard;
