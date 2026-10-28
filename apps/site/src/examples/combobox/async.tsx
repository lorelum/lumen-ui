import { useEffect, useState } from "react";
import { Combobox } from "@lorelum/lumen-ui/components/combobox";

const members = ["Alex Chen", "Jamie Lin", "Morgan Lee", "Taylor Wang"];
// 用延迟模拟调用方的数据服务；实际项目在这里接入自己的 API。
async function searchMembers(query: string): Promise<string[]> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return members.filter((name) => name.toLowerCase().includes(query.toLowerCase()));
}
export default function Example() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<string[]>(members);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    let current = true;
    setLoading(true);
    searchMembers(query).then((result) => {
      if (current) {
        setItems(result);
        setLoading(false);
      }
    });
    return () => {
      current = false;
    };
  }, [query]);
  return (
    <div className="w-full max-w-sm">
      <Combobox items={items} filter={null} inputValue={query} onInputValueChange={setQuery}>
        <Combobox.Control>
          <Combobox.Input aria-label="搜索成员" placeholder="输入成员姓名…" />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.Control>
        <Combobox.Content>
          <Combobox.Status>{loading ? "正在搜索…" : ""}</Combobox.Status>
          <Combobox.Empty>{loading ? "" : "未找到成员"}</Combobox.Empty>
          <Combobox.List>
            {(member: string) => (
              <Combobox.Item key={member} value={member}>
                {member}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox>
    </div>
  );
}
