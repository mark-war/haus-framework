import { Agent } from "models/types";
import Image from "next/image";
import Link from "next/link";

interface Props {
  agent: Agent;
}

export default function AgentCard({ agent }: Props) {
  return (
    <Link
      href={`/team/${agent.id}`}
      className="block p-4 bg-gray-50 rounded shadow hover:shadow-md transition"
    >
      <div className="relative w-full h-48 rounded overflow-hidden mb-4">
        <Image
          src={agent.photo || "/placeholder.jpg"}
          alt={agent.name}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
      <h2 className="text-xl font-semibold">{agent.name}</h2>
      <p className="text-gray-700">{agent.bio}</p>
    </Link>
  );
}
