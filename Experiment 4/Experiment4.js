function compareStrings() {
            const str1 = document.getElementById("string1").value;
            const str2 = document.getElementById("string2").value;

            let result = "";

            
            result += `1. Strict Equality (===): ${str1 === str2}<br>`;

           
            result += `2. Loose Equality (==): ${str1 == str2}<br>`;

            
            if (str1 > str2) {
                result += `3. Lexicographical: "${str1}" > "${str2}"<br>`;
            } else if (str1 < str2) {
                result += `3. Lexicographical: "${str1}" < "${str2}"<br>`;
            } else {
                result += `3. Lexicographical: Both strings are equal<br>`;
            }

           
            if (str1.toLowerCase() === str2.toLowerCase()) {
                result += "4. Case-insensitive: Strings are equal<br>";
            } else {
                result += "4. Case-insensitive: Strings are NOT equal<br>";
            }

           
            const localeResult = str1.localeCompare(str2);
            if (localeResult === 0) {
                result += "5. localeCompare: Strings are equal<br>";
            } else if (localeResult < 0) {
                result += "5. localeCompare: First string comes before second<br>";
            } else {
                result += "5. localeCompare: First string comes after second<br>";
            }

           
            if (str1.includes(str2)) {
                result += `6. Includes: "${str1}" includes "${str2}"<br>`;
            } else if (str2.includes(str1)) {
                result += `6. Includes: "${str2}" includes "${str1}"<br>`;
            } else {
                result += `6. Includes: Neither string includes the other<br>`;
            }

            document.getElementById("result").innerHTML = result;
        }

        function reset() {
            document.getElementById("string1").value = '';
            document.getElementById("string2").value = '';
            document.getElementById("result").innerHTML = '';
        }