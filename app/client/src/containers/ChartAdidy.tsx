import api, { getData } from "@utils/api";
import dayjs from "dayjs";
import { FC, useEffect, useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
} from "chart.js";
import { Line } from "react-chartjs-2";
import Select from "@components/Select";
import useSWR from "swr";
import useFilter from "@hooks/useFilter";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

const ChartAdidy: FC = () => {
  const now = useState(new Date())[0];
  const [params, setFilter, filter] = useFilter();
  const [view, setView] = useState("count");
  const { data: offering } = useSWR("stat/offering", getData);
  const { data } = useSWR(`/adidy/summary/annualy?${params}`, getData);

  const chart = useMemo(() => {
    if (!data) return null;
    console.log(view);
    return {
      labels: data.map((v: any) => dayjs(v._id.date).format("DD-MM")),
      datasets: [
        {
          label: view === "count" ? "chretien" : "Montant",
          data: data.map((v: any) => (view === "count" ? v.count : v.sum)),
          borderColor: "rgb(53, 162, 235)",
          backgroundColor: "rgba(53, 162, 235, 0.7)",
          tension: 0.5,
        },
      ],
    };
  }, [data, view]);

  useEffect(() => {
    setFilter((prev: any) => ({ ...prev, year: new Date().getFullYear() }));
  }, []);
  return (
    <div className="bg-white rounded p-4">
      <div className="flex justify-between">
        <p className="font-medium text-lg">Adidy</p>
        <div className="flex gap-2">
          <Select
            value={view}
            onChange={(e) => setView(e.target.value)}
            options={["Chretien", "Montant"]}
            valueIndex={false}
          />
          <Select
            value={filter.year}
            onChange={(e) => setFilter({ ...filter, year: e.target.value })}
            options={[
              ...Array.from(Array(4).keys()).map((i) =>
                (now.getFullYear() - i).toString(),
              ),
            ]}
            valueIndex={false}
          />
        </div>
      </div>
      <div className=" grid grid-cols-2">
        <div className="">
          {chart && <Line data={chart} options={{ responsive: true }} />}
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default ChartAdidy;
