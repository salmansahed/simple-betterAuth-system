import SignUpForm from "@/components/SignUpForm";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const SignupPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;
  if(user){
    redirect("/dashboard")
  }

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <SignUpForm />
    </div>
  );
};

export default SignupPage;
