import { useState } from "react";
import { ConnectionScreen } from "@/components/ConnectionScreen";
import { ChatRoom } from "@/components/ChatRoom";

const Index = () => {
  const [connection, setConnection] = useState<{
    roomId: string;
    code: string;
  } | null>(null);

  const handleConnect = (roomId: string, code: string) => {
    setConnection({ roomId, code });
  };

  const handleLeave = () => {
    setConnection(null);
  };

  if (connection) {
    return (
      <ChatRoom
        roomId={connection.roomId}
        roomCode={connection.code}
        onLeave={handleLeave}
      />
    );
  }

  return <ConnectionScreen onConnect={handleConnect} />;
};

export default Index;
