
Element return
 function element() {
    // if (messages.length < 0) { this can't be true bc array lenght can't be negative
    if (messages.length === 0) {
      <h2>You're all caught up!</h2>;
    } else if (messages.length === 1) {
      <h2> You have * 1 unread message</h2>;
    } else if (messages.length > 1) {
      <h2> ou have unread {messages.length} messages</h2>;
    }

    withou return it ain't work 
     function element() {
    // if (messages.length < 0) { this can't be true bc array lenght can't be negative
    if (messages.length === 0) {
      return <h2>You're all caught up!</h2>;
    } else if (messages.length === 1) {
      return <h2> You have * 1 unread message</h2>;
    } else if (messages.length > 1) {
      return <h2> ou have unread {messages.length} messages</h2>;
    }