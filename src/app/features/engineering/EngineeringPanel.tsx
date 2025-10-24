import { useEffect, useState } from "react";
import {
  getWarpCoreStatusFirst,
  getShieldStatusFirst,
  getLifeSupportStatusFirst,
  getWeaponsStatusFirst,
} from "src/api/sensors";
import { StatusIndicator } from "src/app/features/engineering/components/StatusIndicator";

function EngineeringPanel() {
  const [warpCoreStatus, setWarpCoreStatus] = useState("Loading...");
  const [shieldStatus, setShieldStatus] = useState("Loading...");
  const [lifeSupportStatus, setLifeSupportStatus] = useState("Loading...");
  const [weaponsStatus, setWeaponsStatus] = useState("Loading...");

  useEffect(() => {
    async function fetchStatuses() {
      const warpCoreData = await getWarpCoreStatusFirst();
      setWarpCoreStatus(warpCoreData.data);

      const shieldData = await getShieldStatusFirst();
      setShieldStatus(shieldData.data);

      const lifeSupportData = await getLifeSupportStatusFirst();
      setLifeSupportStatus(lifeSupportData.data);

      const weaponsSupportData = await getWeaponsStatusFirst();
      setWeaponsStatus(weaponsSupportData.data);
    }

    fetchStatuses();
  }, []);

  return (
    <>
      <h2>Status der Systeme</h2>
      <ul className={"list-group list-group-flush"}>
        <StatusIndicator
          functionName="Warp-Kern"
          warpCoreStatus={warpCoreStatus as "Optimal" | "Critical"}
        />
        <StatusIndicator
          functionName="Schilde"
          warpCoreStatus={shieldStatus as "Optimal" | "Critical"}
        />
        <StatusIndicator
          functionName="Lebenserhaltung"
          warpCoreStatus={lifeSupportStatus as "Optimal" | "Critical"}
        />
        <StatusIndicator
          functionName="Waffen"
          warpCoreStatus={weaponsStatus as "Optimal" | "Critical"}
        />
      </ul>
    </>
  );
}

export { EngineeringPanel };
