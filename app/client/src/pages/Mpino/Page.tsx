import Avatar from "@components/Avatar";
import { solid } from "@fortawesome/fontawesome-svg-core/import.macro";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FC } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import MemberDetails from "@containers/MemberDetails";
import MemberInfoTab from "@containers/MemberInfoTab";
import api, { getData } from "@utils/api";
import { memberStatus } from "@utils/helper";
import toast from "react-hot-toast";
import Family from "@containers/Family";
import AdidyDetails from "@containers/AdidyDetails";
import Button from "@components/Button";
import Adidy from "./Adidy";
import ChangeStatus from "@containers/ChangeStatus";
import usePermission from "@hooks/usePermission";
import Compta from "@containers/Compta";
import { useAppDispatch } from "@redux/hooks";
import { sumSetAction } from "@redux/actions";
import QrCode from "./QrCode";
import Present from "./Present";
import Attendance from "./Attendance";
import Message from "./Message";
import useSWR from "swr";

const Page: FC = () => {
  const { id } = useParams();
  const { data = {}, mutate } = useSWR(
    id ? `/member/get/${id}` : null,
    getData,
  );
  const navigate = useNavigate();
  const { canUpdate, canDelete } = usePermission("member");
  const { canPost } = usePermission("adidy");
  const dispatch = useAppDispatch();

  const onDeleteHandler = () => {
    const conf = window.confirm("Are you sure to proceed to this action?");
    if (conf) {
      api
        .delete("/member/", { data: { id } })
        .then(() => {
          navigate("/christian");
        })
        .catch(function (err) {
          toast.error(err.message);
        });
    }
  };

<<<<<<< HEAD
  useEffect(
    () => {
      if (id != "") {
        api.get("/member/get/" + id).then((res) => setData(res.data));
      } else {
        setData({});
      }
    }, // eslint-disable-next-line
    [id],
  );
=======
>>>>>>> 087b7e6 (add send message to mpino page)
  return (
    <div className="min-h-full bg-white">
      <div className="relative h-[430px] md:h-[37vh] rounded-t overflow-hidden">
        <div className="w-full h-[20vh]  bg-no-repeat bg-cover overflow-hidden bg-line-pattern"></div>
        <div className="w-full flex flex-col md:flex-row  items-center md:items-end -translate-y-[6rem] px-[2rem] ">
          <div className="relative">
            <QrCode member={data}>
              <>
                <Avatar label={data.name} hideLabel size={200} textSize={54} />
                <div className="absolute bottom-0 right-0 border border-white border-t-0 border-l-0 bg-primary rounded-md text-white flex items-end justify-end cursor-pointer w-1/2 h-1/2 text-center -z-10 p-2">
                  <FontAwesomeIcon icon={solid("qrcode")} />
                </div>
              </>
            </QrCode>
          </div>
          <div className={`px-[2rem] grow `}>
            <div className="flex gap-3 justify-center items-center md:justify-start my-4">
              <div
                className={`w-5 aspect-square bg-bg rounded ${memberStatus(
                  data.lastPayDate,
                )}`}
              />
              {canUpdate && (
                <ChangeStatus
                  data={data}
                  onsuccess={(dt) => mutate({ ...data, ...dt })}
                />
              )}
            </div>
            <div className="text-center sm:text-left">
              <p className="text-lg text-center md:text-left">
                <span className="uppercase font-semibold ">{data.name}</span>
                <br />
                <span>{data.forname}</span>
              </p>
              <p className="text-center md:text-left">#{data.mpandrayN}</p>
              <p className="text-center md:text-left h-6">{data.statusNote}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 gap-y-6 md:gap-6 rounded-b min-h-[43vh] ">
        <div className="mb-4 flex justify-evenly md:justify-start gap-4">
          {canPost && (
            <Adidy
              mpandray={id || ""}
              success={() => {
                const culte = localStorage.getItem("culte") ?? 1;
                const part = localStorage.getItem("part") ?? 1;
                api
                  .get(`adidy/summary/me?culte=${culte}&part=${part}`)
                  .then((res) => {
                    if (res.data.sum) {
                      dispatch(sumSetAction(res.data.sum));
                    }
                  });
              }}
            >
              <Button className="bg-primary text-white ">
                <FontAwesomeIcon
                  icon={solid("money-bill-1-wave")}
                  className="text-white cursor-pointer md:mr-2"
                  size="sm"
                />
                <span className="hidden md:inline-block">Handray adidy</span>
              </Button>
            </Adidy>
          )}
          {id && (
            <Present id={id}>
              <Button className="bg-green-500 text-white w-fit cursor-pointer">
                <FontAwesomeIcon
                  icon={solid("user-check")}
                  className="text-white  mr-2"
                  size="sm"
                />
                <span>Présent</span>
              </Button>
            </Present>
          )}

          {canUpdate && (
            <Link to={`/christian/edit/${id}`}>
              <Button className="bg-slate-400 text-white max-w-[150px]">
                <FontAwesomeIcon
                  icon={solid("user-edit")}
                  className="text-white cursor-pointer md:mr-2"
                  size="sm"
                />
                <span className="hidden md:inline-block">Modifier</span>
              </Button>
            </Link>
          )}

          {
            <Message number={data.phone}>
              <Button className="bg-primary text-white w-fit">
                <FontAwesomeIcon
                  icon={solid("message")}
                  className="text-white cursor-pointer"
                  size="sm"
                />
              </Button>
            </Message>
          }

          {canDelete && (
            <Button
              className="bg-red-500 text-white w-fit"
              onClick={() => onDeleteHandler()}
            >
              <FontAwesomeIcon
                icon={solid("trash")}
                className="text-white cursor-pointer"
                size="sm"
              />
            </Button>
          )}
        </div>

        <div className="col-span-2">
          <MemberInfoTab>
            <MemberDetails data={data} />
            <Family data={data} />
            <AdidyDetails />
            <Compta />
            <Attendance id={data._id} />
          </MemberInfoTab>
        </div>
      </div>
    </div>
  );
};

export default Page;
