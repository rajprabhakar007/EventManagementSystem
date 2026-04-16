// components/StatCard.jsx
import { Card, CardContent } from "@mui/material";

const StatCard = ({ icon, title, value }) => {
  return (
    <Card className="rounded-xl shadow-sm w-full">
      <CardContent className="flex items-center gap-3 md:gap-4">
        
        <div className="bg-blue-100 p-2 md:p-3 rounded-full text-blue-500">
          {icon}
        </div>

        <div>
          <p className="text-gray-400 text-xs md:text-sm">{title}</p>
          <h2 className="text-lg md:text-xl font-bold">{value}</h2>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;