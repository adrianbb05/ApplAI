import { predefinedInterests } from "@lib/constants/interests"
import DefaultItemSelection from "@components/user-data/Default-Selection"

export default function InterestSelection() {
  return (
    <DefaultItemSelection
      inputPlaceholder={"custom interest"}
      userItemsKey={"interests"}
      predefinedItems={predefinedInterests}
    />
  )
}
