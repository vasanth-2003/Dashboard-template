

const NotificationLayout = ({ data }) => {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition">
      
      <div className="relative">
        <img
          src={data.avatar}
          alt={data.name}
          className="w-15 h-11 rounded-full object-cover"
        />

        <span
          className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800
          ${data.status === "online" ? "bg-green-500" : "bg-red-500"}`}
        />
      </div>

      <div className="flex flex-col text-sm">
        <p className="text-gray-800 dark:text-white leading-relaxed">
          <span className="font-semibold">{data.name}</span>{" "}
          <span className="text-gray-500 dark:text-gray-400">{data.message}</span>{" "}
          <span className="font-semibold">{data.project}</span>
        </p>

        <div className="text-gray-400 dark:text-gray-500 text-xs mt-1 flex items-center gap-2">
          <span>Project</span>
          <span>•</span>
          <span>{data.time}</span>
        </div>
      </div>
    </div>
  );
};

export default NotificationLayout