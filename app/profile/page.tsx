import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">Profil</h1>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground">
              Email
            </label>
            <p className="text-lg text-foreground">{session.user.email}</p>
          </div>
          {session.user.name && (
            <div>
              <label className="block text-sm font-medium text-muted-foreground">
                Nom
              </label>
              <p className="text-lg text-foreground">{session.user.name}</p>
            </div>
          )}
          <div className="pt-4">
            <form
              action={async () => {
                "use server";
                await signOut();
              }}
            >
              <Button>Se déconnecter</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
