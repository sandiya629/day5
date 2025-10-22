// Grocery List Manager
const groceryList = [];

// 1. Add Item
function addItem(item) {
  groceryList.push(item);
  console.log(`✅ "${item}" added to the grocery list.`);
}

// 2. View Items
function viewList() {
  if (groceryList.length === 0) {
    console.log("🛒 Your grocery list is empty.");
  } else {
    console.log("📝 Grocery List:");
    groceryList.forEach((item, index) => {
      console.log(`${index + 1}. ${item}`);
    });
  }
}

// 3. Remove Item
function removeItem(item) {
  const index = groceryList.indexOf(item);
  if (index !== -1) {
    groceryList.splice(index, 1);
    console.log(`❌ "${item}" removed from the grocery list.`);
  } else {
    console.log(`⚠️ "${item}" not found in the grocery list.`);
  }
}

// Example usage:
addItem("Apples");
addItem("Bread");
addItem("Milk");
viewList();           // Shows all items
removeItem("Bread");  // Removes "Bread"
viewList();           // Shows updated list
