import { Users, DollarSign, Activity, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const stats = [
  {
    title: "총 사용자",
    value: "12,345",
    change: "+12%",
    icon: Users,
    positive: true,
  },
  {
    title: "매출",
    value: "₩4.2M",
    change: "+8%",
    icon: DollarSign,
    positive: true,
  },
  {
    title: "활성 세션",
    value: "1,234",
    change: "-3%",
    icon: Activity,
    positive: false,
  },
  {
    title: "전환율",
    value: "3.24%",
    change: "+1.2%",
    icon: TrendingUp,
    positive: true,
  },
];

const recentActivity = [
  {
    id: "1",
    user: "김철수",
    action: "회원가입",
    status: "completed",
    timestamp: "2분 전",
  },
  {
    id: "2",
    user: "이영희",
    action: "프로필 수정",
    status: "completed",
    timestamp: "5분 전",
  },
  {
    id: "3",
    user: "박민준",
    action: "구매",
    status: "completed",
    timestamp: "10분 전",
  },
  {
    id: "4",
    user: "최수진",
    action: "설정 변경",
    status: "pending",
    timestamp: "15분 전",
  },
  {
    id: "5",
    user: "정현우",
    action: "피드백 작성",
    status: "completed",
    timestamp: "30분 전",
  },
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="대시보드"
        description="전체 현황을 한눈에 확인하세요"
        breadcrumbs={[
          { label: "홈", href: "/" },
          { label: "대시보드" },
        ]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
              <Badge
                variant={stat.positive ? "secondary" : "destructive"}
                className="mt-2 text-xs"
              >
                {stat.change}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>최근 활동</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>사용자</TableHead>
                  <TableHead>작업</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead className="text-right">시간</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivity.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.user}</TableCell>
                    <TableCell>{item.action}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          item.status === "completed"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {item.status === "completed" ? "완료" : "진행 중"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-sm text-muted-foreground">
                      {item.timestamp}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
