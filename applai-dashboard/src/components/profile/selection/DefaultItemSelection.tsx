import CustomInput from "@components/profile/Custom-Item-Input"
import SelectionBadge from "@components/profile/selection/Selection-Badge"
import AllCustomItems from "@components/profile/All-Custom-Items"

interface Props {
  inputPlaceholder: string
  userItemsKey: "skills" | "interests"
  predefinedItems: string[]
}

export default function DefaultItemSelection({
  inputPlaceholder,
  userItemsKey,
  predefinedItems,
}: Props) {
  return (
    <>
      <CustomInput
        placeholder={inputPlaceholder}
        userItemsKey={userItemsKey}
        predefinedItems={predefinedItems}
      />

      <div className="mt-4 flex h-fit w-full flex-row flex-wrap gap-2">
        {predefinedItems.map((skillTitle) => (
          <SelectionBadge
            userItemsKey={userItemsKey}
            key={`${skillTitle}_predefined_${userItemsKey}`}
          >
            {skillTitle}
          </SelectionBadge>
        ))}
        <AllCustomItems
          predefinedItems={predefinedItems}
          userItemsKey={userItemsKey}
        />
      </div>
    </>
  )
}
