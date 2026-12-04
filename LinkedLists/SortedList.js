/*
SortedLists don't really have the same application in JavaScript that they do in C# 
(which is the basis for the video I'm watching) as Arrays take care of most of the concept in JS.
However, for the sake of creating sorting algorithms, I think it would be nice to learn this
framework in the context of a language I already know.
*/

class Node {
    //construct based on the data passed in
    constructor(x) {
        this.data = x;
        this.next = null;
        this.prev = null;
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

function AddHead(list, value) {
    let adding = new Node(value);
    if (list != null) {
        list.prev = adding;
    }

    list = adding;

    if 
}
function Add()
/*
Setting the list up is different for a Sorted List
We can't just append the next node to the beginning or end--we must add it 
at its INSERTION POINT (for numbers, in ascending order)

BUT, it still pays to have AddToHead and AddToTail functions
*/



let newSortedList = Node(1);
