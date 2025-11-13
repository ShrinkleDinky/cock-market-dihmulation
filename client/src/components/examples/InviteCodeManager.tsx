import InviteCodeManager from "../InviteCodeManager";

export default function InviteCodeManagerExample() {
  const mockCodes = [
    {
      id: "1",
      code: "TRADE2025A",
      createdAt: "2025-11-01 10:30 AM",
      usedBy: "trader_john",
      isActive: false,
    },
    {
      id: "2",
      code: "FRIEND42X",
      createdAt: "2025-11-02 2:15 PM",
      usedBy: null,
      isActive: true,
    },
    {
      id: "3",
      code: "INVEST99Z",
      createdAt: "2025-11-03 9:00 AM",
      usedBy: "investor_sarah",
      isActive: false,
    },
    {
      id: "4",
      code: "MARKET8K",
      createdAt: "2025-11-04 4:45 PM",
      usedBy: null,
      isActive: true,
    },
    {
      id: "5",
      code: "gubbynih",
      createdAt: "2025-11-05 11:20 AM",
      usedBy: null,
      isActive: true,
    },
  ];

  return (
    <InviteCodeManager
      codes={mockCodes}
      onGenerate={() => console.log("Generate new code")}
      onDelete={(id) => console.log("Delete code", id)}
    />
  );
}
