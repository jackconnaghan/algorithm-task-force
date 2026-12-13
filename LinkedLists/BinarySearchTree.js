/*
Creates a node
with left and right pointers
*/
class Node {
    constructor(x) {
        this.data = x;
        this.left = null;
        this.right = null;
    }
}

/*
Creates the tree with a root pointer
*/
class BSTree {
    constructor(x) {
        this.root = x;
    }

    insert(data) {
        console.log("hello!");
        //create new node and initialize with data
        let newNode = new Node(data);

        //if root is null...
        if (this.root === null) {
            //...then make root equal to new Node with data
            this.root = newNode;
            console.log("node added");
            //if root is NOT null...
        } else {
            //..run recurInsertNode function with this.root = node and newNode = newNode
            this.recurInsertNode(this.root, newNode);
        }
    }
    recurInsertNode(node, newNode) {
        let compare;

        //we've already ensured tree is not null 
        //BECAUSE THIS FUNCTION CAN ONLY BE CALLED on a TREE (this)
        //and we also know root is NOT null because we handle that case in insert

        //if newNode.data is less than node.data (which starts as root)...
        if (newNode.data < node.data) {

            //...AND if node.left is NULL...
            if (node.left === null) {
                //insert newNode in the null node.left variable
                node.left = newNode;
            } else {
                //otherwise, use RECURSION to call function again
                //using node.left as the new parent node to check
                //and sending the same newNode along with it
                this.recurInsertNode(node.left, newNode)
            }
            //if newNode.data is MORE THAN OR EQUAL TO node.data...
        } else {
            //..AND if node.right is null...
            if (node.right === null) {
                //...insert newNode in node.right
                node.right = newNode;
            } else {
                //otherwise, recurse until you find the null right node
                this.recurInsertNode(node.right, newNode);
            }
        }
    }

    //assisted by GeeksForGeeks remove explanation 
    remove(data) {
        //don't need a lot of logic here, just take data
        //and create a new root node that points to a 
        //new version of the tree with the chosen data removed
        this.root = this.removeNode(this.root, data);
    }
    //key refers to the data we will be checking for
    recurRemove(node, key) {
        //if root node is null then tree is empty
        if (node === null) {
            return null;
        }

        //if data to be deleted is less than root's data, 
        //then recursively move it to left subtree
        else if (key < node.data) {
            node.left = this.removeNode(node.left, key);
            //when node.left resurfaces, return the new node back to the 
            //call that called the function recursively
            //I'll illustrate it when i'm done typing
            return node;
        } else if (key > node.data) {
            node.right = this.removeNode(node.right, key);
            return node;
            //we reach this else if key == node.data,
            //so we handle deletion here
        } else {
            //deleting node with no children
            //this means the node we've found is equal to key (see we're in the else)
            //and has no children
            if (node.left === null && node.right === null) {
                node = null;
                return node;
            }

            //deleting node with one child
            if (node.left === null) {
                node = node.right;
                return node;
            } else if (node.right === null) {
                node = node.left;
                return node;
            }

            //deleting node with two children
            //minimum node of the right subtree
            //is stored in aux
            //uses helper function findMinNode
            let aux = this.findMinNode(node.right);
            node.data = aux.data;

            node.right = this.removeNode(node.right, aux.data);
            return node;
        }
        //explanation from geeksForGeeks: 
        /*
        remove(data) - It is helper methods which call removeNode 
            by passing root node and given data and updates the 
            root of the tree with the value returned by the function
        removeNode(node, data) - It searches for a node with 
            a given data and then perform certain steps to delete it.
        Deleting the leaf node - As leaf node does not have any children,
            hence they can be easily removed and null is 
            returned to the parent node
        Deleting a node with one child - 
            If a node has a left child, then we update the 
            pointer of the parent node to the left child 
            of the node to be deleted and similarly, if a 
            node have a right child then we update the 
            pointer of the parent node to the right child 
            of the node to be deleted
        Deleting a node with two children - 
            In order to delete a node with two children 
            we find the node with minimum value in its right 
            subtree and replace this node with the minimum 
            valued node and remove the minimum valued node 
            from the tree
        */
    }

    //this helper function searches for a node with a minimum
    //value starting from node
    findMinNode(node) {
        //if left of a node is null, 
        //then node must be minimum node
        if (node.left === null) {
            return node;
        } else {
            return this.findMinNode(node.left);
        }
    }

    recurPrint(node) {
        if (this === null) {
            console.log("Your tree is empty. Ending print operation...");
            return;
        } else if (this.root === null) {
            console.log("Your tree's root is null. No nodes to read. Ending print operation...");
            return;
        }


    }
}

//need RECURSION for this, so maybe more general
function printTree(tree) {
    //null tree will end the function
    if (tree == null) {
        console.log("Your tree is empty. Ending print operation...");
        return;
    } else if (tree.root == null) {
        console.log("Your tree's root is null. No nodes to read. Ending print operation...");
        return;
    }

    let reader = tree.root;

    /*
    Spell It Out
    Right now, the below code goes like this:
    1. if reader is null, return.
    2. If reader has null left and right nodes, do lots of stuff
    3. otherwise,return
    So We're never actually moving to the next node. At some point I moved the 
    extra if statements to be nested

    while (true) {
        if (reader == null) return;
        if (reader.left == null && reader.right == null) {
            //right now, this is what it takes to print just the data of the 
            //node. Why is reader != root? It seems to be 
            console.log(reader.data);
            if (root.left != null) {
                reader = reader.left;
            }
            if (root.right != null) {
                reader = reader.right;
            }
        }
        else {
            return;
        }
    }
    */
    while (reader != null && reader.left != null && reader.right != null) {
        while (true) {
            if (reader == null) console.log("Nothing to read.");
            if (reader.left == null && reader.right == null) console.log(reader.data);
            if (reader.left != null && reader.right == null) {
                reader = reader.left;
                break;
            }
            if (reader.right != null) {
                reader = reader.right;
                break;
            }
        }
    }
}

//THIS ONE DOESN'T USE RECURSION...consider using recursion
//returns parent node of newly-added node
//RIGHT NOW, this function exists outside the BSTree class--
//consider adding it to the BSTree class so it can use "this" calls
function insertNode(tree, data) {
    let newNode = new Node(data);
    let compare;

    if (tree == null) {
        // console.log("we had to make a new tree!");
        // compare = new BSTree(new Node(null));
        console.log("X Tree was null. Returning new BSTree object with root data equal to your data parameter...");
        console.log(`tree.root.data: ${newNode.data}`);
        let tempTree = new BSTree(newNode);
        return tempTree;
    } else if (tree?.root == null) {
        console.log("XX Tree exists, but tree.root was null. Returning tree with root node full of yummy data...");
        tree.root = newNode;
        return tree;
    }

    compare = tree.root;

    while (compare != null) {
        if (newNode.data < compare.data) {
            if (compare.left == null) {
                compare.left = newNode;
                console.log("+ new node placed left. Ending loop...");
                break;
            } else {
                console.log("<-- navigating left...");
                compare = compare.left;
            }
        }
        else if (newNode.data >= compare.data) {
            if (compare.right == null) {
                compare.right = newNode;
                console.log("+ new node placed right. Ending loop...");
                break;
            } else {
                console.log("--> navigating right...");
                compare = compare.right;
            }
        } else {
            console.log("X End insert operation.");
            break;
        }
    }
    console.log("Done with this add function.");
    return compare;
}

//below are guided by GeeksForGeeks explanation of BSTree functions
//utilizing recursion

//removes the first instance of a value in the tree
function removeNode(tree, data) {

}

//simple increment function that uses recursion to count to 10
function recursionTest(x) {
    console.log(x);
    x++;
    if (x < 10) {
        x = recursionTest(x);
    }
    return x;
}
//root code
let root = new Node(8);
let tree = new BSTree(root);
let tree2;

// insertNode(tree, 4);
// insertNode(tree, 2);
// insertNode(tree, 1);
// insertNode(tree, 8);
// insertNode(tree, 9);
// printTree(tree);

//test other inserts
// insertNode(null, null);
// insertNode(new BSTree, null);
// insertNode(null, 3);
// insertNode(tree2, 1);
// printTree(tree2);

tree.insert(3);
tree.insert(9);
tree.insert(5);

console.log("final: " + recursionTest(1));