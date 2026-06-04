import { getTypes } from "../../actions/general/general.actions";
import useFetch from "../../hooks/genres/useFetch";

export default function VideoTypes() {
  const { data: videoTypes } = useFetch("types", getTypes);

  console.log(videoTypes);
  return <div>VideoTypes</div>;
}
