import { LayoutDashboard } from 'lucide-react';
import { Calendar } from 'lucide-react';
import { UserRound } from 'lucide-react';
import { BookText } from 'lucide-react';
import { TableProperties } from 'lucide-react';
import { ChartPie } from 'lucide-react';



export const Sidebaroptions = [
    {
        title:"Dashboard",
        to : "/dashboard",
        icon: <LayoutDashboard/>
    },
    {
        title:"Chart",
        to : "/chart",
        icon: <ChartPie/>
    },
    {
        title:"Tables",
        to : "/table",
        icon: <TableProperties/>
    }
]