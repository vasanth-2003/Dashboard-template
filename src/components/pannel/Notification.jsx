import { X } from "lucide-react";
import { notifications } from "../../services/Api";
import NotificationLayout from "../layout/NotificationLayout";

const Notification=() =>{
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-700 border border-gray-200 dark:border-gray-600 w-[60vh] absolute z-10 right-6">

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-600">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
          Notification
        </h2>
      </div>

      {/* Notification List */}
      <div className="max-h-[360px] overflow-y-auto px-3">
        {notifications.map((item) => (
          <NotificationLayout key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
}

export default Notification