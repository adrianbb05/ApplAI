import CustomInput from "@components/user-data/Default-Custom-Item-Input"
import DefaultSelectionBadge from "@components/user-data/Default-Selection-Badge"
import DefaultAllCustomItems from "@components/user-data/Default-All-Custom-Items"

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
          <DefaultSelectionBadge
            userItemsKey={userItemsKey}
            key={`${skillTitle}_predefined_${userItemsKey}`}
          >
            {skillTitle}
          </DefaultSelectionBadge>
        ))}
        <DefaultAllCustomItems
          predefinedItems={predefinedItems}
          userItemsKey={userItemsKey}
        />
      </div>
    </>
  )
}
