import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import { Bell, Trash2, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/notifications/my");
      setNotifications(res.data.notifications);
    } catch (error) {
      toast.error("Failed to load notifications");
    }
  };

  const markAsRead = async (id) => {
    try {
      await API.patch(`/notifications/${id}/read`);

      setNotifications((prev) =>
        prev.map((notification) =>
          notification._id === id
            ? { ...notification, isRead: true }
            : notification
        )
      );

      toast.success("Notification marked as read");
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const deleteNotification = async (id) => {
    try {
      await API.delete(`/notifications/${id}`);

      setNotifications((prev) =>
        prev.filter((notification) => notification._id !== id)
      );

      toast.success("Notification deleted");
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen px-6 py-12 text-white">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold mb-10 flex items-center gap-3">
          <Bell className="text-amber-400" />
          Notifications
        </h1>

        {notifications.length === 0 ? (
          <div className="text-center text-zinc-400 py-20 text-xl">
            No Notifications Yet 🎉
          </div>
        ) : (
          <div className="space-y-5">

            {notifications.map((notification) => (

              <motion.div
                key={notification._id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl border p-6 ${
                  notification.isRead
                    ? "bg-white/5 border-white/10"
                    : "bg-amber-500/10 border-amber-400"
                }`}
              >
                <div className="flex justify-between items-start">

                  <div>

                    <p className="text-lg">
                      {notification.message}
                    </p>

                    <p className="text-zinc-400 text-sm mt-2">
                      {new Date(notification.createdAt).toLocaleString()}
                    </p>

                  </div>

                  <div className="flex gap-3">

                    {!notification.isRead && (
                      <button
                        onClick={() => markAsRead(notification._id)}
                        className="p-2 rounded-lg bg-green-600 hover:bg-green-500"
                      >
                        <CheckCircle size={18} />
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(notification._id)}
                      className="p-2 rounded-lg bg-red-600 hover:bg-red-500"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default Notifications;