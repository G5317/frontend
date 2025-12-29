If you give an element a font size of 1.25em (*20px by default*), inside of that element 1em is now equal to 20px. That means that if you give one of the *nested* elements a font size of .875em, the actual computed font size is 17.5px, not a value from your type scale!

Stick to *px* or *rem* units — it’s the only way to guarantee you’re actually sticking to the system.

