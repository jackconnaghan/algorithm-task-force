//import nothing

/*
LinkedLists are a more complicated way of making an array (ragebait)
The real description: They are a way to hold data that allows for quick traversal
from one piece of data to the next in the sequence. 
They have no max length like arrays
and you can make any operations you like by declaring them as functions within your HEAD class.

A NODE represents a location in memory that has two pieces of data:
1. The data that is being saved, and 
2. A POINTER to the next piece of data that's being saved

The HEAD of a LinkedList represents the first piece of data in that list, 
and subsequent pieces of data point to head.next, head.next.next, etc. because NEXT refers to 
a NODE object, which will have its own NEXT variable with another Node object, etc.
*/
class Node {
    //construct based on the data passed in
    constructor(x) {
        this.data = x;
        this.next = null;
    }
    //that's it for the Node class
}

function deleteKthNodes(head, K) {

    //check if list is empty or K is 1
    if (head === 1 || K === 1) {
        return null;
    }

    //temp node to traverse the list
    let temp = head;
    let prev = null;
    let count = 1;
    //move to the Kth node
    //"while temp is not null AND the next node is not null"
    while (temp !== null && temp.next !== null) {
        //if next node is the Kth node
        //points to temp.next, checks if that node is the Kth node,
        //then sets it up for deletion
        if((count + 1) % K === 0) {
            let nodeToDelete = temp.next;

            //supercede original temp.next with what is essentially temp.next.next
            //effectively skipping the original temp.next that came in with 
            // the most current run of the while loop
            temp.next = nodeToDelete.next;

            //free memory
            //sets the space in memory up for garbage removal (backend stuff dw)
            nodeToDelete = null;
        } else {
            //move to next node
            temp = temp.next;
        }

        count++;
    }
    //return modified list
    //remember, looking at structure below, "head" "contains" the entire list as sub-Nodes
    return head;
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

//"driver code" (basically what would go in "main" in another language)
//I copied this from geeksforgeeks dot com
//as you can see, it's all an extension of head--that's what keeps the data connected
let head = new Node(1);
head.next = new Node(2);
head.next.next = new Node(3);
head.next.next.next = new Node(4);
head.next.next.next.next = new Node(5);
head.next.next.next.next.next = new Node(6);
head.next.next.next.next.next.next = new Node(7);
head.next.next.next.next.next.next.next = new Node(8);
head.next.next.next.next.next.next.next.next = new Node(9);
head.next.next.next.next.next.next.next.next.next = new Node(10);

printList(head);

deleteKthNodes(head, 3);
printList(head);