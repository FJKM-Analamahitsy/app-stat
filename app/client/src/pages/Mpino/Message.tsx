import Modal from "@components/Modal";
import { solid } from "@fortawesome/fontawesome-svg-core/import.macro";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import api, { getData } from "@utils/api";
import { FC, ReactNode, useState } from "react";
import toast from "react-hot-toast";
import useSWR from "swr";

interface Props {
  children: ReactNode;
  number: string;
}

const Message: FC<Props> = ({ children, number }) => {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const { data: token } = useSWR(`sms/token`, getData);

  const onSend = async () => {
    setSending(true);
    if (number.startsWith("0")) {
      number = number.slice(1);
    }

    if (number.length === 9) {
      const payload = {
        token: token.access_token,
        message,
        number,
      };

      const result = await api.post("sms", payload);
      if (result.status !== 201) {
        setSending(false);
        toast.success("Message envoyé");
      }
    }
  };
  return (
    <Modal>
      <>{children}</>
      <div className="bg-white p-4 rounded min-w-[40vw]">
        <div>
          <p className="text-slate-500 text-end mb-1">{message.length}/320</p>
          <textarea
            className="border p-2 w-full min-h-20 rounded"
            placeholder="message"
            maxLength={320}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <div>
          <button
            className="bg-primary p-2 px-8 text-white rounded flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={onSend}
            disabled={message === ""}
          >
            <FontAwesomeIcon icon={solid("paper-plane")} size="sm" />
            {sending ? "En cours..." : "Envoyer"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default Message;
