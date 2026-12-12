
import { useParams, useNavigate } from "react-router-dom";
import { JitsiMeeting } from "@jitsi/react-sdk";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const VideoConsultation = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();

  if (!appointmentId) {
    return <div className="p-8">Invalid appointment.</div>;
  }

  // Must match the room name used by the doctor portal.
  const roomName = `swasthlink-consultation-${appointmentId}`;

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="flex items-center justify-between mb-4">
        <Button variant="outline" onClick={() => navigate("/appointments")}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Appointments
        </Button>

        <h1 className="text-lg font-semibold">
          Patient Video Consultation
        </h1>
      </div>

      <div className="h-[80vh] overflow-hidden rounded-xl border">
        <JitsiMeeting
          domain="meet.jit.si"
          roomName={roomName}
          configOverwrite={{
            startWithAudioMuted: false,
            startWithVideoMuted: false,
          }}
          interfaceConfigOverwrite={{
            DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
          }}
          userInfo={{
            displayName: "SwasthLink Patient",
          }}
          getIFrameRef={(iframe) => {
            iframe.style.height = "100%";
            iframe.style.width = "100%";
          }}
        />
      </div>
    </div>
  );
};

export default VideoConsultation;
