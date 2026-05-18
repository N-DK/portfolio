import { GitHubUserInfo, projectServices } from "@/services";
import Image from "next/image";

async function getInfo(): Promise<GitHubUserInfo | null> {
  const res = await projectServices.getInfo();
  return res.data;
}

export default async function Info() {
  const info = await getInfo();
  return (
    <div className="flex items-center">
      <div className="w-[50px] h-[50px] rounded-full overflow-hidden relative">
        <Image
          src={info?.avatar_url || "/ava.jpg"}
          alt="Avatar"
          fill
          className="object-cover"
          style={{
            objectPosition: "center center",
          }}
        />
      </div>
      <div className="ml-4">
        <h3 className="text-[16px] text-foreground font-bold">{info?.login}</h3>
        <p className="text-[14px] text-muted-foreground">{info?.name}</p>
      </div>
    </div>
  );
}
