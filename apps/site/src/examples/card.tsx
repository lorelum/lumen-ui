import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@lorelum/lumen-ui/components/card";
import { Button } from "@lorelum/lumen-ui/components/button";
export default function CardExample() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>默认面板</CardTitle>
          <CardDescription>边界与轻阴影表达独立内容。</CardDescription>
        </CardHeader>
        <CardContent>使用 CardHeader、CardContent 与 CardFooter 组织内容。</CardContent>
        <CardFooter>
          <Button size="sm">查看详情</Button>
        </CardFooter>
      </Card>
      <Card variant="soft">
        <CardHeader>
          <CardTitle>柔和面板</CardTitle>
          <CardDescription>同一主题下的另一种内容层次。</CardDescription>
        </CardHeader>
        <CardContent>使用 variant="soft"，不在页面里覆写颜色。</CardContent>
      </Card>
    </div>
  );
}
