import { useState } from "react";
import { Button } from "@lorelum/lum-ui/components/button";
export default function ButtonExample() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => setCount((value) => value + 1)}>已点击 {count} 次</Button>
      <Button variant="outline">描边</Button>
      <Button variant="secondary">次要</Button>
      <Button variant="ghost">轻量</Button>
      <Button variant="destructive">危险操作</Button>
      <Button variant="link" nativeButton={false} render={<a href="#参数" />}>
        查看参数
      </Button>
      <Button disabled>不可用</Button>
    </div>
  );
}
