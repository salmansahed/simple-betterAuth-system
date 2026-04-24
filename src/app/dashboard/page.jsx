import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const Dashboard = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;

  if(!user){
    redirect("/auth/signin")
  }

  return (
    <div className="flex justify-center items-center min-h-[90vh]">
      <h1 className="text-5xl font-bold">This is dashboard page!</h1>
    </div>
  );
};

export default Dashboard;
