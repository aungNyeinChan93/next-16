import {
  getServerSession,
  type ServerSession,
} from "@/features/auth/auth-actions";
import React from "react";

const ProfilePage = async () => {
  const session: ServerSession = await getServerSession();
  return (
    <React.Fragment>
      <main className="text-gray-500">
        <pre>{JSON.stringify(session, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default ProfilePage;
