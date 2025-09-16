import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import DashboardClient from "components/DashboardClient";



export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/api/auth/signin?callbackUrl=/dashboard");
  }

   const  userData = {
    name:session.user.name ?? '',
    email:session.user.email ?? '',
    image:session.user.image ?? '',
  };

  return <DashboardClient user={userData} />;
}
