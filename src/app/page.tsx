
'use client';
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertTriangle,
  ClipboardCheck,
  FileText,
  FileWarning,
  LogIn,
  Search,
  ShieldX,
  Ship,
  UserPlus,
} from "lucide-react"
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  const inspectionSchedules = [
    {
      name: "MV Neptune",
      imo: "9468544",
      date: "2024-08-15",
      status: "Scheduled",
    },
    {
      name: "Oceanic Explorer",
      imo: "9317462",
      date: "2024-08-20",
      status: "Scheduled",
    },
    {
      name: "Fishing Gear #302",
      imo: "N/A",
      date: "2024-08-22",
      status: "Scheduled",
    },
    {
      name: "MV Titan",
      imo: "9166838",
      date: "2024-09-01",
      status: "Pending",
    },
    {
      name: "Coastal Runner",
      imo: "9876543",
      date: "2024-09-05",
      status: "Scheduled",
    },
  ]

  const alerts = [
    {
      icon: <AlertTriangle className="h-5 w-5 text-destructive" />,
      bgColor: "bg-destructive/10",
      title: "Overdue Inspection",
      description: "MV Voyager is 5 days overdue for inspection.",
    },
    {
      icon: <ShieldX className="h-5 w-5 text-accent" />,
      bgColor: "bg-accent/10",
      title: "License Expiring Soon",
      description: "License for 'Sea Serpent' expires in 15 days.",
    },
    {
      icon: <FileWarning className="h-5 w-5 text-yellow-600" />,
      bgColor: "bg-yellow-600/10",
      title: "Missing Registration",
      description: "Registration documents for Gear #412 are missing.",
    },
    {
      icon: <AlertTriangle className="h-5 w-5 text-destructive" />,
      bgColor: "bg-destructive/10",
      title: "Overdue Inspection",
      description: "Fishing Gear #219 is 2 days overdue.",
    },
  ]

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">
              Maritime Insights Hub
            </h1>
            <p className="text-muted-foreground">
              Your central dashboard for maritime operations.
            </p>
          </div>
          <div className="flex items-center gap-2 mt-4 sm:mt-0">
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search vessels, gear, owners..."
                className="w-full rounded-lg bg-card pl-8 md:w-[200px] lg:w-[320px]"
              />
            </div>
             <Link href="/login" passHref>
              <Button variant="outline">
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Button>
            </Link>
            <Link href="/register" passHref>
              <Button>
                <UserPlus className="mr-2 h-4 w-4" />
                Register
              </Button>
            </Link>
          </div>
        </header>
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Registered Vessels
              </CardTitle>
              <Ship className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">
                +201 since last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Pending Registrations
              </CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+45</div>
              <p className="text-xs text-muted-foreground">
                +12 since last week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Inspections Due
              </CardTitle>
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89</div>
              <p className="text-xs text-muted-foreground">
                In the next 30 days
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                2 critical, 10 moderate
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle className="font-headline">
                Upcoming Inspection Schedules
              </CardTitle>
              <CardDescription>
                A list of scheduled inspections for vessels and gear.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vessel/Gear</TableHead>
                    <TableHead className="hidden sm:table-cell">IMO</TableHead>
                    <TableHead>Inspection Date</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inspectionSchedules.map((item) => (
                    <TableRow key={item.name}>
                      <TableCell>
                        <div className="font-medium">{item.name}</div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">{item.imo}</TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={item.status === "Pending" ? "outline" : "default"}>
                          {item.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Recent Alerts</CardTitle>
              <CardDescription>
                Critical updates and required actions.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              {alerts.map((alert, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className={`p-2 rounded-full ${alert.bgColor}`}>
                    {alert.icon}
                  </div>
                  <div className="grid gap-1">
                    <p className="text-sm font-medium leading-none">
                      {alert.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {alert.description}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        <div className="flex justify-center mt-4">
          <Link href="/inspection" passHref>
              <Button>
                <ClipboardCheck className="mr-2 h-4 w-4" />
                Submit New Inspection
              </Button>
            </Link>
        </div>
      </main>
    </div>
  )
}
