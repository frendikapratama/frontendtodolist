import React, { useState } from "react";
import { Calendar, MapPin, Clock } from "lucide-react";
import useMeetings from "../../../hook/BookingMeeting/useMeetings";
import UpdateMeetingForm from "./UpdateMeetingForm";
import RescheduleMeetingForm from "./RescheduleMeetingForm";
import CancelMeetingDialog from "./CancelMeetingDialog";

const theme = {
  panel: "bg-white border border-slate-200/80",
  headerRow: "bg-blue-700",
  headerBorder: "border-blue-800",
  rowHover: "hover:bg-slate-50",
  rowDivide: "divide-slate-100",
  iconBoxBg: "bg-blue-50 border border-blue-100 text-blue-600",
};

const STATUS_STYLES = {
  scheduled: {
    label: "Scheduled",
    className: "bg-blue-50 text-blue-700 border border-blue-200",
    dot: "bg-blue-400",
  },
  in_progress: {
    label: "In Progress",
    className: "bg-amber-50 text-amber-700 border border-amber-200",
    dot: "bg-orange-400",
  },
  completed: {
    label: "Completed",
    className: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    dot: "bg-teal-400",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-rose-50 text-rose-700 border border-rose-200",
    dot: "bg-rose-400",
  },
};

const StatusBadge = ({ status, language }) => {
  const isIndonesian = language === "id";
  const statusLabels = { scheduled: "Terjadwal", in_progress: "Sedang Berlangsung", completed: "Selesai", cancelled: "Dibatalkan" };
  const s = STATUS_STYLES[status] || {
    label: isIndonesian ? (status || "Tidak diketahui") : status,
    className: "bg-slate-100 text-slate-700 border border-slate-200",
    dot: "bg-slate-400",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${s.className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`}></span>
      {isIndonesian ? (statusLabels[status] || s.label) : s.label}
    </span>
  );
};

const TableMeetingToday = ({ compact = false, language = "en" }) => {
  const isIndonesian = language === "id";
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [modalType, setModalType] = useState(null);

  const { useMeetingsAllToday } = useMeetings();
  const { meetings, isLoading } = useMeetingsAllToday();
  // Sizing yang menyesuaikan compact / normal, terpusat juga
  const sizing = {
    cellPad: compact ? "py-3 px-2" : "py-4 px-4",
    headText: compact ? "text-sm" : "text-lg",
    bodyText: compact ? "text-sm" : "text-lg",
    titleText: compact ? "text-xl" : "text-2xl",
    iconBox: compact ? "w-10 h-10" : "w-12 h-12",
    iconSize: compact ? 20 : 24,
  };

  const formatMeetingType = (type) => {
    if (!type) return "";

    return type
      .replace(/_/g, " ")
      .replace(/-/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  const openModal = (type, meeting) => {
    setSelectedMeeting(meeting);
    setModalType(type);
    document.getElementById("meetingManagementModal").showModal();
  };

  const closeModal = () => {
    setSelectedMeeting(null);
    setModalType(null);
    document.getElementById("meetingManagementModal").close();
  };

  const formatDateTime = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return d.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  const formatTime = (dateStr) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    return d.toLocaleString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="flex flex-col h-full min-h-0 space-y-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center pb-2 shrink-0">
        <div className="flex items-center gap-3">
          <div
            className={`${sizing.iconBox} rounded-xl flex items-center justify-center shadow-inner shrink-0 ${theme.iconBoxBg}`}
          >
            <Calendar size={sizing.iconSize} />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2
                className={`${sizing.titleText} text-slate-800 font-bold tracking-tight`}
              >
                Jadwal Rapat Hari Ini
              </h2>
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                {meetings.length || 0} Total
              </span>
            </div>
            {!compact && (
              <p className="text-sm text-slate-500 mt-0.5">
                Pantau semua rapat ruang konferensi yang dijadwalkan hari ini.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Container Table */}
      <div
        className={`backdrop-blur-md rounded-xl overflow-hidden transition-all duration-300 shadow-sm flex-1 min-h-0 flex flex-col ${theme.panel}`}
      >
        <div className="overflow-auto w-full flex-1 min-h-0">
          <table className="table w-full border-collapse text-left">
            <thead className={`sticky top-0 z-10 ${theme.headerRow}`}>
              <tr className={`border-b ${theme.headerBorder}`}>
                <th
                  className={`font-semibold texttracking-wider text-white ${sizing.cellPad} ${sizing.headText}`}
                >
                  {isIndonesian ? "Judul" : "Title"}
                </th>
                <th
                  className={`font-semibold tracking-wider text-white ${sizing.cellPad} ${sizing.headText}`}
                >
                  {isIndonesian ? "Ruangan" : "Room"}
                </th>
                <th
                  className={`font-semibold tracking-wider text-white ${sizing.cellPad} ${sizing.headText}`}
                >
                  {isIndonesian ? "Waktu" : "Time"}
                </th>
                <th
                  className={`font-semibold tracking-wider text-white ${sizing.cellPad} ${sizing.headText}`}
                >
                  {isIndonesian ? "Penyelenggara" : "Organizer"}
                </th>
                {!compact && (
                  <th
                    className={`font-semibold tracking-wider text-white ${sizing.cellPad} ${sizing.headText}`}
                  >
                    {isIndonesian ? "Jenis Rapat" : "Meeting Type"}
                  </th>
                )}
                <th
                  className={`font-semibold tracking-wider text-white ${sizing.cellPad} ${sizing.headText}`}
                >
                  Status
                </th>
              </tr>
            </thead>

            <tbody className={`divide-y ${theme.rowDivide}`}>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="text-center py-12">
                    <span className="loading loading-spinner loading-md text-blue-600"></span>
                  </td>
                </tr>
              ) : meetings.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-12 text-slate-500 text-sm"
                  >
                    {isIndonesian ? "Tidak ada rapat untuk hari ini." : "No meetings found for today."}
                  </td>
                </tr>
              ) : (
                meetings.map((meeting) => (
                  <tr
                    key={meeting._id}
                    className={`transition-colors ${theme.rowHover}`}
                  >
                    <td
                      className={`font-medium text-slate-800 ${sizing.cellPad} max-w-[350px]`}
                      title={meeting.title}
                    >
                      <div
                        className={`wrap-break-word line-clamp-2 ${sizing.bodyText}`}
                      >
                        {meeting.title}
                      </div>
                      {/* {meeting.description && (
                        <div className="text-xs text-slate-400 font-normal mt-1 wrap-break-word line-clamp-2">
                          {meeting.description}
                        </div>
                      )} */}
                    </td>

                    <td className={sizing.cellPad}>
                      <div className="flex items-center gap-1.5 text-slate-600">
                        <MapPin size={14} className="text-blue-600 shrink-0" />
                        <span
                          className={`truncate wrap-break-word whitespace-normal max-w-[200px] ${sizing.bodyText}`}
                        >
                          {meeting.roomId?.nama || "-"}
                        </span>
                      </div>
                    </td>

                    <td className={sizing.cellPad}>
                      <div className="flex flex-col text-slate-600 text-xs">
                        <span className="flex items-center gap-1 font-medium whitespace-nowrap">
                          <Clock size={12} className="text-blue-600 shrink-0" />
                          {formatDateTime(meeting.startTime)} -{" "}
                          {formatTime(meeting.endTime)}
                        </span>
                      </div>
                    </td>

                    <td
                      className={`text-slate-600 capitalize ${sizing.cellPad} ${sizing.bodyText}`}
                    >
                      {meeting.organizerId?.username || "-"}
                    </td>

                    {!compact && (
                      <td
                        className={`text-slate-600 ${sizing.cellPad} ${sizing.bodyText}`}
                      >
                        {formatMeetingType(meeting.meetingType) || "-"}
                      </td>
                    )}

                    <td className={sizing.cellPad}>
                      <div className="flex items">
                        <StatusBadge status={meeting.status} language={language} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Main Modal untuk Edit/Reschedule/Cancel */}
      <dialog id="meetingManagementModal" className="modal">
        <div className="modal-box w-11/12 max-w-xl bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200">
            <h3 className="font-bold text-xl">
              {modalType === "edit" && (isIndonesian ? "Perbarui Rapat" : "Update Meeting")}
              {modalType === "reschedule" && (isIndonesian ? "Jadwalkan Ulang Rapat" : "Reschedule Meeting")}
              {modalType === "cancel" && (isIndonesian ? "Batalkan Rapat" : "Cancel Meeting")}
            </h3>
            <button
              onClick={closeModal}
              className="btn btn-sm btn-circle btn-ghost text-slate-500 hover:text-slate-800"
            >
              ✕
            </button>
          </div>

          {selectedMeeting && modalType === "edit" && (
            <UpdateMeetingForm meeting={selectedMeeting} onClose={closeModal} />
          )}
          {selectedMeeting && modalType === "reschedule" && (
            <RescheduleMeetingForm
              meeting={selectedMeeting}
              onClose={closeModal}
            />
          )}
          {selectedMeeting && modalType === "cancel" && (
            <CancelMeetingDialog
              meeting={selectedMeeting}
              onClose={closeModal}
            />
          )}
        </div>

        <form method="dialog" className="modal-backdrop">
          <button onClick={closeModal}>{isIndonesian ? "Tutup" : "close"}</button>
        </form>
      </dialog>
    </div>
  );
};

export default TableMeetingToday;
