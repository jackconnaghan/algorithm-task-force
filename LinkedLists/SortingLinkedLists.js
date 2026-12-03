//import nothing

//attempting to sort a singly-linked list
class Node {
    //construct based on the data passed in
    constructor(x) {
        this.data = x;
        this.next = null;
    }
    //that's it for the Node class
}

function printList(head) {
    let current = head;

    //instead of a for loop, use a while loop
    //explain why later
    while (current) {
        console.log(current.data);
        if (current.next) {
            console.log(" -> ");
        }
        current = current.next;
    }
    console.log(" - THE END - ")
}

//FIRST, need function to get length of a LinkedList
function getLength(head) {
    //create new variable for head so we don't alter the LL
    let current = head;
    //instantiate length at 0
    let length = 0;

    //while current has a value, add 1 to length and set current equal to current.next
    while (current != null) {
        length++;
        current = current.next;
    }
    return length;
}
//PULLED FROM GEEKSFORGEEKS FOR DEMONSTRATION PURPOSES
// Function to perform bubble 
// sort on the linked list
function bubbleSort(head) {
    let currNode = head;
    let len = getLength(head);
    let itr = 0;
    let swapped;

    // Iterating over the whole linked list
    while (itr < len) {
        let traverseNode = head;
        let prevNode = head;
        swapped = false;

        while (traverseNode.next !== null) {

            // Temporary pointer to store the next
            // pointer of traverseNode
            let ptr = traverseNode.next;
            if (traverseNode.data > ptr.data) {
                swapped = true;
                if (traverseNode === head) {

                    // Performing swap operations and
                    // updating the head of the linked list
                    traverseNode.next = ptr.next;
                    ptr.next = traverseNode;
                    prevNode = ptr;
                    head = prevNode;
                }
                else {

                    // Performing swap operation
                    traverseNode.next = ptr.next;
                    ptr.next = traverseNode;
                    prevNode.next = ptr;
                    prevNode = ptr;
                }
                continue;
            }
            prevNode = traverseNode;
            traverseNode = traverseNode.next;
        }

        // If no swap occurred, break the loop
        if (!swapped) {
            break;
        }

        itr++;
    }

    // Returning the head of the linked list
    return head;
}


    //"driver code" (basically what would go in "main" in another language)
    //I copied this from geeksforgeeks dot com
    //as you can see, it's all an extension of head--that's what keeps the data connected
    let head = new Node(1);
    head.next = new Node(6);
    head.next.next = new Node(4);
    head.next.next.next = new Node(3);
    head.next.next.next.next = new Node(5);
    head.next.next.next.next.next = new Node(7);
    head.next.next.next.next.next.next = new Node(9);
    head.next.next.next.next.next.next.next = new Node(2);
    head.next.next.next.next.next.next.next.next = new Node(10);
    head.next.next.next.next.next.next.next.next.next = new Node(8);

    sortLinkedList(head);

    printList(head);