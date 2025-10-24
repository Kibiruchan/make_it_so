import clsx from "clsx";

interface StatusIndicatorProps {
  functionName: string;
  warpCoreStatus: "Optimal" | "Critical";
}

function StatusIndicator({
  functionName,
  warpCoreStatus,
}: StatusIndicatorProps) {
  return (
    <li className={"d-flex list-group-item gap-3"}>
      <div>{functionName}: </div>
      <div
        className={clsx(
          "badge align-self-center",
          warpCoreStatus === "Critical" ? "text-bg-danger" : "text-bg-success"
        )}
      >
        {warpCoreStatus}
      </div>
    </li>
  );
}

export { StatusIndicator };
export type { StatusIndicatorProps };
