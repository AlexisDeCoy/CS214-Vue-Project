const userData = [
  {
    username: "AlexisDeCoy",
    favSong: "4VstRC1fSN7JuHnvwom2tD",
    reviews: {
      "4ei9nlTAa7KUp0ZuqryhXC": 4, // Hellfire
      "17cia5k4BpGVlyEfqrFH50": 5, // Can't Catch Me Now
      "34DiG62c4St1lc9ULuuY8t": 4, // The Otherside
      "6pCesx8BBK7A6wevRbTVfk": 5, // RELAX AFTER WORK WITH A DRINK
      "5Ds1FRxEq20yhhtVY3JukM": 3, // Love Like Mine
      "6hvczQ05jc1yGlp9zhb95V": 4, // Kill This Love
      "5sbooPcNgIE22DwO0VNGUJ": 3, // POP/STARS
      "6tgaf9F3ZHgIlXpdymEfUe": 4, // sound in my head
      "2DMxXBUiCTp3oa6NAimrEX": 4, // Show Off
      "6R4NjnvN8gZFPlNFqGAVWT": 4, // Insanely Illegal Cage Fight
      "7FOgcfdz9Nx5V9lCNXdBYv": 4, // Red Wine Supernova
      "1ovtvpb50WVY9VFZzHp77r": 3, // Liquor Store
      "3o9kpgkIcffx0iSwxhuNI2": 3, // Numb Little Bug
      "5LtrJHnBO57EoVHsLR6xR8": 2, // Palm Reader
      "5TIyFlLF0EfYOUZH1TYxBq": 4, // More Than a Friend
      "6YCoEXslhHQCcQeWWvzbJJ": 5, // Father Finlee
      "4VstRC1fSN7JuHnvwom2tD": 5, // Monstarrr
      "48XkVAagIoQHCsOlJtXUd5": 4, // still feel.
      "22TntnVO3lQNDR5nsvxGRs": 5, // Achilles Come Down
      "4mXEWiBHTn9F7kbzKdN5ej": 5, // Pacific
      "0RLvCkklp4o8Q5CMn6I86v": 3, // Everything Is Going Great
      "0mEFqF30sAoUNKBgCQcsn0": 2, // I'm Good
      "7CAbF0By0Fpnbiu6Xn5ZF7": 3, // Kingslayer
      "5g3vDbjW1S08XRb2AZ1rkV": 4, // Fingers To The Bone
      "08v6GcxD4gF8aZ1yuPry0A": 1, // Love From The Other Side
      "6EqH6OTtC3KMxRsU2OGF9A": 3, // Cadillac Dust
      "0bGH7ezs7WdDwpqnsvGf1z": 2, // Purple Hat
      "6l70xzvmZdAJnM41s0iPDD": 3, // deathwish
      "0RVmQhPYqnyCGzIPo6K5cs": 3, // The Devil
      "4tvVKTTnvDal5mUhf80RJC": 4, // U Love It
      "4ssTGg2D7T4hsSqABgcsMA": 4, // Human
      "4CigTjRg2PZZKYAus45wOA": 5, // snakes
      "3DJO7LOeOmZqTEYkUC3h5e": 2, // Great! Big! Party!
      "5ED22kt24wp0QVTWnOHQH0": 5, // Lifeguard
      "4rrEmelWLx5GkbpKTFWbcx": 5, // Prosecco
      "0uth6JMSGzbmREU9esuWX5": 3, // Shadow Of Mine
      "5sX8XyI1pdReiCbSpOjCaf": 5, // Black Rum
      "2FSVMyqLldC36p0deIYvI9": 2, // Trust
      "35JOZj5csZXE5AAyhhJPm9": 3, // Princess
      "48PfgqTFnn1oo6FPbRGYci": 5, // Gospel Therapy
      "2Tdkz4mLxN8szqcMeNWcI8": 3, // mememe
      "7w09r53aPON8ZUvEAnPe94": 4, // Ghost
      "75bLecYzbQpsnFMSWl055x": 4, // Bathroom Bitch
      "62KDBtXUavG9gsDa1Bj3uu": 5, // SO Sick
      "5PdZuVQMXk0q6Cw0AuwPov": 2, // NEVER FUCKING KNOW
      "2eWz1ODTF9DcKikcwxsc9A": 2, // Papercut
      "4dZajf6P1Mxk3gRfDjg3ZK": 3, // HUH
      "1Y2583xYzwiEXDetAB7H1Q": 5, // Sex with a Ghost
      "2AZP1drUawYrCTSo9lgSX0": 5, // Down The Rabbit Hole
      "3KtKf4Nj004sozEJhq1N6q": 2, // Kiss Me Girl
      "4ZtFanR9U6ndgddUvNcjcG": 3, // good 4 u
      "1VPUpUwtbpoRVXt0txVU0w": 4, // S.O.B.
      "2kS6td1yvmpNgZTt1q5pQq": 3, // Hayloft
      "3xIIZTjLwmy0X1Amv5g5IT": 5, // Eagle
      "74qc0EjjUi8Nzbq9pgS7Pc": 4, // Weight
      "51FNfc26Vj9R7J1mCospQ3": 2, // Wish You Would
      "276zciJ7Fg7Jk6Ta6QuLkp": 4, // Come Down
      "2A9rFFPwsnhusCh8ZMBvYY": 5, // Nobody Speak
      "0Dw9z44gXhplDh5HCWZIxP": 3, // You Oughta Know
      "4Pz149y6KA6Q3RGwD1XUhz": 4, // Holy Water
      "57Oi4yqY27uJzCyqFWIP5q": 1, // 3 Musketeers
      "4e9eGQYsOiBcftrWXwsVco": 5, // Aerials
      "1vgOqiI9YSONVN9NjH1Snw": 4, // dead yet
      "4EpZ4eYuZOwPSSwyqpdHnJ": 5, // Sunflower
      "4eAwB5pnKFTmsgc3zWoYO0": 5, // Fake It
      "0hw2CGX8jaIpS4jGDn3dfa": 4, // Lachryma
      "2frHN3k2l7UzpLQVgRRgqu": 1, // Chic Tweetz
      "7rbECVPkY5UODxoOUVKZnA": 1, // I Wonder
      "7EZC6E7UjZe63f1jRmkWxt": 3, // Zombie

    },
  },
  {
    username: "BuggieWuggie",
    favSong: "08v6GcxD4gF8aZ1yuPry0A",
    reviews: {
      "4ei9nlTAa7KUp0ZuqryhXC": 4, // Hellfire
      "17cia5k4BpGVlyEfqrFH50": 5, // Can't Catch Me Now
      "34DiG62c4St1lc9ULuuY8t": 3, // The Otherside
      "6pCesx8BBK7A6wevRbTVfk": 5, // RELAX AFTER WORK WITH A DRINK
      "5Ds1FRxEq20yhhtVY3JukM": 4, // Love Like Mine
      "6hvczQ05jc1yGlp9zhb95V": 2, // Kill This Love
      "5sbooPcNgIE22DwO0VNGUJ": 2, // POP/STARS
      "6tgaf9F3ZHgIlXpdymEfUe": 4, // sound in my head
      "2DMxXBUiCTp3oa6NAimrEX": 3, // Show Off
      "6R4NjnvN8gZFPlNFqGAVWT": 1, // Insanely Illegal Cage Fight
      "7FOgcfdz9Nx5V9lCNXdBYv": 4, // Red Wine Supernova
      "1ovtvpb50WVY9VFZzHp77r": 2, // Liquor Store
      "3o9kpgkIcffx0iSwxhuNI2": 3, // Numb Little Bug
      "5LtrJHnBO57EoVHsLR6xR8": 3, // Palm Reader
      "5TIyFlLF0EfYOUZH1TYxBq": 3, // More Than a Friend
      "6YCoEXslhHQCcQeWWvzbJJ": 5, // Father Finlee
      "4VstRC1fSN7JuHnvwom2tD": 2, // Monstarrr
      "48XkVAagIoQHCsOlJtXUd5": 1, // still feel.
      "22TntnVO3lQNDR5nsvxGRs": 5, // Achilles Come Down
      "4mXEWiBHTn9F7kbzKdN5ej": 5, // Pacific
      "0RLvCkklp4o8Q5CMn6I86v": 4, // Everything Is Going Great
      "0mEFqF30sAoUNKBgCQcsn0": 2, // I'm Good
      "7CAbF0By0Fpnbiu6Xn5ZF7": 4, // Kingslayer
      "5g3vDbjW1S08XRb2AZ1rkV": 5, // Fingers To The Bone
      "08v6GcxD4gF8aZ1yuPry0A": 5, // Love From The Other Side
      "6EqH6OTtC3KMxRsU2OGF9A": 4, // Cadillac Dust
      "0bGH7ezs7WdDwpqnsvGf1z": 4, // Purple Hat
      "6l70xzvmZdAJnM41s0iPDD": 3, // deathwish
      "0RVmQhPYqnyCGzIPo6K5cs": 4, // The Devil
      "4tvVKTTnvDal5mUhf80RJC": 3, // U Love It
      "4ssTGg2D7T4hsSqABgcsMA": 1, // Human
      "4CigTjRg2PZZKYAus45wOA": 1, // snakes
      "3DJO7LOeOmZqTEYkUC3h5e": 4, // Great! Big! Party!
      "5ED22kt24wp0QVTWnOHQH0": 5, // Lifeguard
      "4rrEmelWLx5GkbpKTFWbcx": 4, // Prosecco
      "0uth6JMSGzbmREU9esuWX5": 3, // Shadow Of Mine
      "5sX8XyI1pdReiCbSpOjCaf": 5, // Black Rum
      "2FSVMyqLldC36p0deIYvI9": 5, // Trust
      "35JOZj5csZXE5AAyhhJPm9": 2, // Princess
      "48PfgqTFnn1oo6FPbRGYci": 4, // Gospel Therapy
      "2Tdkz4mLxN8szqcMeNWcI8": 5, // mememe
      "7w09r53aPON8ZUvEAnPe94": 5, // Ghost
      "75bLecYzbQpsnFMSWl055x": 2, // Bathroom Bitch
      "62KDBtXUavG9gsDa1Bj3uu": 2, // SO Sick
      "5PdZuVQMXk0q6Cw0AuwPov": 2, // NEVER FUCKING KNOW
      "2eWz1ODTF9DcKikcwxsc9A": 4, // Papercut
      "4dZajf6P1Mxk3gRfDjg3ZK": 3, // HUH
      "1Y2583xYzwiEXDetAB7H1Q": 4, // Sex with a Ghost
      "2AZP1drUawYrCTSo9lgSX0": 4, // Down The Rabbit Hole
      "3KtKf4Nj004sozEJhq1N6q": 3, // Kiss Me Girl
      "4ZtFanR9U6ndgddUvNcjcG": 3, // good 4 u
      "1VPUpUwtbpoRVXt0txVU0w": 3, // S.O.B.
      "2kS6td1yvmpNgZTt1q5pQq": 2, // Hayloft
      "3xIIZTjLwmy0X1Amv5g5IT": 3, // Eagle
      "74qc0EjjUi8Nzbq9pgS7Pc": 2, // Weight
      "51FNfc26Vj9R7J1mCospQ3": 3, // Wish You Would
      "276zciJ7Fg7Jk6Ta6QuLkp": 5, // Come Down
      "2A9rFFPwsnhusCh8ZMBvYY": 5, // Nobody Speak
      "0Dw9z44gXhplDh5HCWZIxP": 5, // You Oughta Know
      "4Pz149y6KA6Q3RGwD1XUhz": 3, // Holy Water
      "57Oi4yqY27uJzCyqFWIP5q": 1, // 3 Musketeers
      "4e9eGQYsOiBcftrWXwsVco": 4, // Aerials
      "1vgOqiI9YSONVN9NjH1Snw": 5, // dead yet
      "4EpZ4eYuZOwPSSwyqpdHnJ": 4, // Sunflower
      "4eAwB5pnKFTmsgc3zWoYO0": 5, // Fake It
      "2frHN3k2l7UzpLQVgRRgqu": 1, // Chic Tweetz
      "3vRYtf5xgPrYeVzAmqvzTd": 4, // The Salmon Dance
      "7rbECVPkY5UODxoOUVKZnA": 1, // I Wonder
      "3AM5mBRomYW2ViQrRP4MXz": 3, // MORE JOY!
      "0R3TWpoxAhT3HDXM7tpRzS": 4, // Ghostride
      "7EZC6E7UjZe63f1jRmkWxt": 4, // Zombie
    },
  },
  {
    username: "BigBilly",
    favSong: "0mEFqF30sAoUNKBgCQcsn0",
    reviews: {
      "17cia5k4BpGVlyEfqrFH50": 3, // Can't Catch Me Now
      "34DiG62c4St1lc9ULuuY8t": 2, // The Otherside
      "5Ds1FRxEq20yhhtVY3JukM": 4, // Love Like Mine
      "6hvczQ05jc1yGlp9zhb95V": 4, // Kill This Love
      "5sbooPcNgIE22DwO0VNGUJ": 4, // POP/STARS
      "2DMxXBUiCTp3oa6NAimrEX": 1, // Show Off
      "6R4NjnvN8gZFPlNFqGAVWT": 2, // Insanely Illegal Cage Fight
      "7FOgcfdz9Nx5V9lCNXdBYv": 5, // Red Wine Supernova
      "3o9kpgkIcffx0iSwxhuNI2": 5, // Numb Little Bug
      "5LtrJHnBO57EoVHsLR6xR8": 2, // Palm Reader
      "5TIyFlLF0EfYOUZH1TYxBq": 4, // More Than a Friend
      "4VstRC1fSN7JuHnvwom2tD": 3, // Monstarrr
      "48XkVAagIoQHCsOlJtXUd5": 4, // still feel.
      "4mXEWiBHTn9F7kbzKdN5ej": 3, // Pacific
      "0RLvCkklp4o8Q5CMn6I86v": 5, // Everything Is Going Great
      "0mEFqF30sAoUNKBgCQcsn0": 5, // I'm Good
      "7CAbF0By0Fpnbiu6Xn5ZF7": 1, // Kingslayer
      "08v6GcxD4gF8aZ1yuPry0A": 2, // Love From The Other Side
      "0bGH7ezs7WdDwpqnsvGf1z": 5, // Purple Hat
      "6l70xzvmZdAJnM41s0iPDD": 3, // deathwish
      "0RVmQhPYqnyCGzIPo6K5cs": 3, // The Devil
      "4tvVKTTnvDal5mUhf80RJC": 4, // U Love It
      "4ssTGg2D7T4hsSqABgcsMA": 1, // Human
      "4CigTjRg2PZZKYAus45wOA": 4, // snakes
      "3DJO7LOeOmZqTEYkUC3h5e": 4, // Great! Big! Party!
      "5ED22kt24wp0QVTWnOHQH0": 2, // Lifeguard
      "4rrEmelWLx5GkbpKTFWbcx": 5, // Prosecco
      "0uth6JMSGzbmREU9esuWX5": 1, // Shadow Of Mine
      "5sX8XyI1pdReiCbSpOjCaf": 4, // Black Rum
      "35JOZj5csZXE5AAyhhJPm9": 5, // Princess
      "2Tdkz4mLxN8szqcMeNWcI8": 4, // mememe
      "7w09r53aPON8ZUvEAnPe94": 1, // Ghost
      "75bLecYzbQpsnFMSWl055x": 3, // Bathroom Bitch
      "62KDBtXUavG9gsDa1Bj3uu": 4, // SO Sick
      "5PdZuVQMXk0q6Cw0AuwPov": 2, // NEVER FUCKING KNOW
      "4dZajf6P1Mxk3gRfDjg3ZK": 3, // HUH
      "1Y2583xYzwiEXDetAB7H1Q": 2, // Sex with a Ghost
      "2AZP1drUawYrCTSo9lgSX0": 2, // Down The Rabbit Hole
      "4ZtFanR9U6ndgddUvNcjcG": 4, // good 4 u
      "1VPUpUwtbpoRVXt0txVU0w": 1, // S.O.B.
      "2kS6td1yvmpNgZTt1q5pQq": 1, // Hayloft
      "74qc0EjjUi8Nzbq9pgS7Pc": 5, // Weight
      "51FNfc26Vj9R7J1mCospQ3": 3, // Wish You Would
      "276zciJ7Fg7Jk6Ta6QuLkp": 2, // Come Down
      "2A9rFFPwsnhusCh8ZMBvYY": 3, // Nobody Speak
      "0Dw9z44gXhplDh5HCWZIxP": 1, // You Oughta Know
      "4Pz149y6KA6Q3RGwD1XUhz": 2, // Holy Water
      "57Oi4yqY27uJzCyqFWIP5q": 4, // 3 Musketeers
      "4e9eGQYsOiBcftrWXwsVco": 1, // Aerials
      "1vgOqiI9YSONVN9NjH1Snw": 3, // dead yet
      "4EpZ4eYuZOwPSSwyqpdHnJ": 2, // Sunflower
      "4eAwB5pnKFTmsgc3zWoYO0": 1, // Fake It
      "0hw2CGX8jaIpS4jGDn3dfa": 1, // Lachryma
      "2frHN3k2l7UzpLQVgRRgqu": 1, // Chic Tweetz
      "3vRYtf5xgPrYeVzAmqvzTd": 4, // The Salmon Dance
      "7rbECVPkY5UODxoOUVKZnA": 4, // I Wonder
      "07DhDvQq1HLq5W46GDeQU5": 5, // Cow Killers
      "7EZC6E7UjZe63f1jRmkWxt": 3, // Zombie
    },
  },
  {
    username: "Goo",
    favSong: "4eAwB5pnKFTmsgc3zWoYO0",
    reviews: {
      "17cia5k4BpGVlyEfqrFH50": 3, // Can't Catch Me Now
      "34DiG62c4St1lc9ULuuY8t": 2, // The Otherside
      "6hvczQ05jc1yGlp9zhb95V": 2, // Kill This Love
      "5sbooPcNgIE22DwO0VNGUJ": 2, // POP/STARS
      "2DMxXBUiCTp3oa6NAimrEX": 3, // Show Off
      "6R4NjnvN8gZFPlNFqGAVWT": 5, // Insanely Illegal Cage Fight
      "7FOgcfdz9Nx5V9lCNXdBYv": 2, // Red Wine Supernova
      "5LtrJHnBO57EoVHsLR6xR8": 3, // Palm Reader
      "6YCoEXslhHQCcQeWWvzbJJ": 4, // Father Finlee
      "4VstRC1fSN7JuHnvwom2tD": 4, // Monstarrr
      "22TntnVO3lQNDR5nsvxGRs": 3, // Achilles Come Down
      "4mXEWiBHTn9F7kbzKdN5ej": 3, // Pacific
      "0mEFqF30sAoUNKBgCQcsn0": 4, // I'm Good
      "7CAbF0By0Fpnbiu6Xn5ZF7": 5, // Kingslayer
      "5g3vDbjW1S08XRb2AZ1rkV": 4, // Fingers To The Bone
      "08v6GcxD4gF8aZ1yuPry0A": 3, // Love From The Other Side
      "6EqH6OTtC3KMxRsU2OGF9A": 4, // Cadillac Dust
      "0bGH7ezs7WdDwpqnsvGf1z": 2, // Purple Hat
      "6l70xzvmZdAJnM41s0iPDD": 2, // deathwish
      "0RVmQhPYqnyCGzIPo6K5cs": 1, // The Devil
      "4tvVKTTnvDal5mUhf80RJC": 3, // U Love It
      "4ssTGg2D7T4hsSqABgcsMA": 4, // Human
      "4CigTjRg2PZZKYAus45wOA": 5, // snakes
      "5ED22kt24wp0QVTWnOHQH0": 4, // Lifeguard
      "0uth6JMSGzbmREU9esuWX5": 2, // Shadow Of Mine
      "5sX8XyI1pdReiCbSpOjCaf": 4, // Black Rum
      "2FSVMyqLldC36p0deIYvI9": 5, // Trust
      "35JOZj5csZXE5AAyhhJPm9": 1, // Princess
      "48PfgqTFnn1oo6FPbRGYci": 4, // Gospel Therapy
      "2Tdkz4mLxN8szqcMeNWcI8": 2, // mememe
      "7w09r53aPON8ZUvEAnPe94": 5, // Ghost
      "62KDBtXUavG9gsDa1Bj3uu": 2, // SO Sick
      "2eWz1ODTF9DcKikcwxsc9A": 2, // Papercut
      "4dZajf6P1Mxk3gRfDjg3ZK": 1, // HUH
      "1Y2583xYzwiEXDetAB7H1Q": 2, // Sex with a Ghost
      "4ZtFanR9U6ndgddUvNcjcG": 1, // good 4 u
      "1VPUpUwtbpoRVXt0txVU0w": 4, // S.O.B.
      "2kS6td1yvmpNgZTt1q5pQq": 4, // Hayloft
      "3xIIZTjLwmy0X1Amv5g5IT": 5, // Eagle
      "74qc0EjjUi8Nzbq9pgS7Pc": 2, // Weight
      "51FNfc26Vj9R7J1mCospQ3": 2, // Wish You Would
      "276zciJ7Fg7Jk6Ta6QuLkp": 4, // Come Down
      "2A9rFFPwsnhusCh8ZMBvYY": 5, // Nobody Speak
      "0Dw9z44gXhplDh5HCWZIxP": 5, // You Oughta Know
      "4Pz149y6KA6Q3RGwD1XUhz": 1, // Holy Water
      "57Oi4yqY27uJzCyqFWIP5q": 1, // 3 Musketeers
      "4e9eGQYsOiBcftrWXwsVco": 5, // Aerials
      "1vgOqiI9YSONVN9NjH1Snw": 2, // dead yet
      "4eAwB5pnKFTmsgc3zWoYO0": 5, // Fake It
      "0hw2CGX8jaIpS4jGDn3dfa": 4, // Lachryma
      "2frHN3k2l7UzpLQVgRRgqu": 1, // Chic Tweetz
      "3vRYtf5xgPrYeVzAmqvzTd": 3, // The Salmon Dance
      "7EZC6E7UjZe63f1jRmkWxt": 5, // Zombie
    },
  },
  {
    username: "Andrew",
    favSong: "0hw2CGX8jaIpS4jGDn3dfa",
    reviews: {
      "17cia5k4BpGVlyEfqrFH50": 3, // Can't Catch Me Now
      "5Ds1FRxEq20yhhtVY3JukM": 2, // Love Like Mine
      "6hvczQ05jc1yGlp9zhb95V": 5, // Kill This Love
      "6tgaf9F3ZHgIlXpdymEfUe": 2, // sound in my head
      "6R4NjnvN8gZFPlNFqGAVWT": 1, // Insanely Illegal Cage Fight
      "7FOgcfdz9Nx5V9lCNXdBYv": 5, // Red Wine Supernova
      "5LtrJHnBO57EoVHsLR6xR8": 4, // Palm Reader
      "6YCoEXslhHQCcQeWWvzbJJ": 4, // Father Finlee
      "22TntnVO3lQNDR5nsvxGRs": 2, // Achilles Come Down
      "7CAbF0By0Fpnbiu6Xn5ZF7": 3, // Kingslayer
      "6EqH6OTtC3KMxRsU2OGF9A": 3, // Cadillac Dust
      "0bGH7ezs7WdDwpqnsvGf1z": 4, // Purple Hat
      "4tvVKTTnvDal5mUhf80RJC": 2, // U Love It
      "4ssTGg2D7T4hsSqABgcsMA": 3, // Human
      "4CigTjRg2PZZKYAus45wOA": 5, // snakes
      "5ED22kt24wp0QVTWnOHQH0": 3, // Lifeguard
      "0uth6JMSGzbmREU9esuWX5": 2, // Shadow Of Mine
      "48PfgqTFnn1oo6FPbRGYci": 2, // Gospel Therapy
      "7w09r53aPON8ZUvEAnPe94": 4, // Ghost
      "75bLecYzbQpsnFMSWl055x": 4, // Bathroom Bitch
      "62KDBtXUavG9gsDa1Bj3uu": 4, // SO Sick
      "4dZajf6P1Mxk3gRfDjg3ZK": 2, // HUH
      "2AZP1drUawYrCTSo9lgSX0": 4, // Down The Rabbit Hole
      "4ZtFanR9U6ndgddUvNcjcG": 2, // good 4 u
      "3xIIZTjLwmy0X1Amv5g5IT": 4, // Eagle
      "51FNfc26Vj9R7J1mCospQ3": 2, // Wish You Would
      "2A9rFFPwsnhusCh8ZMBvYY": 3, // Nobody Speak
      "4Pz149y6KA6Q3RGwD1XUhz": 3, // Holy Water
      "57Oi4yqY27uJzCyqFWIP5q": 1, // 3 Musketeers
      "4e9eGQYsOiBcftrWXwsVco": 4, // Aerials
      "4EpZ4eYuZOwPSSwyqpdHnJ": 2, // Sunflower
      "0hw2CGX8jaIpS4jGDn3dfa": 5, // Lachryma
      "2frHN3k2l7UzpLQVgRRgqu": 4, // Chic Tweetz
      "3vRYtf5xgPrYeVzAmqvzTd": 4, // The Salmon Dance
      "7rbECVPkY5UODxoOUVKZnA": 1, // I Wonder
      "07DhDvQq1HLq5W46GDeQU5": 4, // Cow Killers
      "3AM5mBRomYW2ViQrRP4MXz": 3, // MORE JOY!
      "0R3TWpoxAhT3HDXM7tpRzS": 4, // Ghostride
      "7EZC6E7UjZe63f1jRmkWxt": 1, // Zombie
    },
  },
  {
    username: "Trixie",
    favSong: "4ZtFanR9U6ndgddUvNcjcG",
    reviews: {
      "17cia5k4BpGVlyEfqrFH50": 5, // Can't Catch Me Now
      "5Ds1FRxEq20yhhtVY3JukM": 4, // Love Like Mine
      "6hvczQ05jc1yGlp9zhb95V": 3, // Kill This Love
      "5sbooPcNgIE22DwO0VNGUJ": 3, // POP/STARS
      "2DMxXBUiCTp3oa6NAimrEX": 2, // Show Off
      "6R4NjnvN8gZFPlNFqGAVWT": 1, // Insanely Illegal Cage Fight
      "7FOgcfdz9Nx5V9lCNXdBYv": 5, // Red Wine Supernova
      "3o9kpgkIcffx0iSwxhuNI2": 5, // Numb Little Bug
      "5LtrJHnBO57EoVHsLR6xR8": 4, // Palm Reader
      "5TIyFlLF0EfYOUZH1TYxBq": 3, // More Than a Friend
      "48XkVAagIoQHCsOlJtXUd5": 4, // still feel.
      "22TntnVO3lQNDR5nsvxGRs": 3, // Achilles Come Down
      "4mXEWiBHTn9F7kbzKdN5ej": 5, // Pacific
      "0mEFqF30sAoUNKBgCQcsn0": 2, // I'm Good
      "7CAbF0By0Fpnbiu6Xn5ZF7": 2, // Kingslayer
      "0bGH7ezs7WdDwpqnsvGf1z": 4, // Purple Hat
      "6l70xzvmZdAJnM41s0iPDD": 2, // deathwish
      "4tvVKTTnvDal5mUhf80RJC": 3, // U Love It
      "4ssTGg2D7T4hsSqABgcsMA": 1, // Human
      "4CigTjRg2PZZKYAus45wOA": 2, // snakes
      "3DJO7LOeOmZqTEYkUC3h5e": 4, // Great! Big! Party!
      "4rrEmelWLx5GkbpKTFWbcx": 5, // Prosecco
      "0uth6JMSGzbmREU9esuWX5": 5, // Shadow Of Mine
      "35JOZj5csZXE5AAyhhJPm9": 1, // Princess
      "2Tdkz4mLxN8szqcMeNWcI8": 3, // mememe
      "75bLecYzbQpsnFMSWl055x": 4, // Bathroom Bitch
      "5PdZuVQMXk0q6Cw0AuwPov": 5, // NEVER FUCKING KNOW
      "4dZajf6P1Mxk3gRfDjg3ZK": 3, // HUH
      "1Y2583xYzwiEXDetAB7H1Q": 5, // Sex with a Ghost
      "2AZP1drUawYrCTSo9lgSX0": 3, // Down The Rabbit Hole
      "3KtKf4Nj004sozEJhq1N6q": 4, // Kiss Me Girl
      "4ZtFanR9U6ndgddUvNcjcG": 5, // good 4 u
      "1VPUpUwtbpoRVXt0txVU0w": 2, // S.O.B.
      "2kS6td1yvmpNgZTt1q5pQq": 5, // Hayloft
      "276zciJ7Fg7Jk6Ta6QuLkp": 3, // Come Down
      "2A9rFFPwsnhusCh8ZMBvYY": 4, // Nobody Speak
      "0Dw9z44gXhplDh5HCWZIxP": 4, // You Oughta Know
      "57Oi4yqY27uJzCyqFWIP5q": 4, // 3 Musketeers
      "1vgOqiI9YSONVN9NjH1Snw": 4, // dead yet
      "4EpZ4eYuZOwPSSwyqpdHnJ": 5, // Sunflower
      "4eAwB5pnKFTmsgc3zWoYO0": 2, // Fake It
      "2frHN3k2l7UzpLQVgRRgqu": 1, // Chic Tweetz
      "07DhDvQq1HLq5W46GDeQU5": 4, // Cow Killers
      "3AM5mBRomYW2ViQrRP4MXz": 2, // MORE JOY!
      "7EZC6E7UjZe63f1jRmkWxt": 5, // Zombie
    },
  },
  {
    username: "FxckThisSong",
    favSong: "2frHN3k2l7UzpLQVgRRgqu",
    reviews: {
      "2frHN3k2l7UzpLQVgRRgqu": 1, // Chic Tweetz
    },
  }
]

export default userData

// {
//   username: "",
//   reviews: {
//     "4ei9nlTAa7KUp0ZuqryhXC": 0, // Hellfire
//     "17cia5k4BpGVlyEfqrFH50": 0, // Can't Catch Me Now
//     "34DiG62c4St1lc9ULuuY8t": 0, // The Otherside
//     "6pCesx8BBK7A6wevRbTVfk": 0, // RELAX AFTER WORK WITH A DRINK
//     "5Ds1FRxEq20yhhtVY3JukM": 0, // Love Like Mine
//     "6hvczQ05jc1yGlp9zhb95V": 0, // Kill This Love
//     "5sbooPcNgIE22DwO0VNGUJ": 0, // POP/STARS
//     "6tgaf9F3ZHgIlXpdymEfUe": 0, // sound in my head
//     "2DMxXBUiCTp3oa6NAimrEX": 0, // Show Off
//     "6R4NjnvN8gZFPlNFqGAVWT": 0, // Insanely Illegal Cage Fight
//     "7FOgcfdz9Nx5V9lCNXdBYv": 0, // Red Wine Supernova
//     "1ovtvpb50WVY9VFZzHp77r": 0, // Liquor Store
//     "3o9kpgkIcffx0iSwxhuNI2": 0, // Numb Little Bug
//     "5LtrJHnBO57EoVHsLR6xR8": 0, // Palm Reader
//     "5TIyFlLF0EfYOUZH1TYxBq": 0, // More Than a Friend
//     "6YCoEXslhHQCcQeWWvzbJJ": 0, // Father Finlee
//     "4VstRC1fSN7JuHnvwom2tD": 0, // Monstarrr
//     "48XkVAagIoQHCsOlJtXUd5": 0, // still feel.
//     "22TntnVO3lQNDR5nsvxGRs": 0, // Achilles Come Down
//     "4mXEWiBHTn9F7kbzKdN5ej": 0, // Pacific
//     "0RLvCkklp4o8Q5CMn6I86v": 0, // Everything Is Going Great
//     "0mEFqF30sAoUNKBgCQcsn0": 0, // I'm Good
//     "7CAbF0By0Fpnbiu6Xn5ZF7": 0, // Kingslayer
//     "5g3vDbjW1S08XRb2AZ1rkV": 0, // Fingers To The Bone
//     "08v6GcxD4gF8aZ1yuPry0A": 0, // Love From The Other Side
//     "6EqH6OTtC3KMxRsU2OGF9A": 0, // Cadillac Dust
//     "0bGH7ezs7WdDwpqnsvGf1z": 0, // Purple Hat
//     "6l70xzvmZdAJnM41s0iPDD": 0, // deathwish
//     "0RVmQhPYqnyCGzIPo6K5cs": 0, // The Devil
//     "4tvVKTTnvDal5mUhf80RJC": 0, // U Love It
//     "4ssTGg2D7T4hsSqABgcsMA": 0, // Human
//     "4CigTjRg2PZZKYAus45wOA": 0, // snakes
//     "3DJO7LOeOmZqTEYkUC3h5e": 0, // Great! Big! Party!
//     "5ED22kt24wp0QVTWnOHQH0": 0, // Lifeguard
//     "4rrEmelWLx5GkbpKTFWbcx": 0, // Prosecco
//     "0uth6JMSGzbmREU9esuWX5": 0, // Shadow Of Mine
//     "5sX8XyI1pdReiCbSpOjCaf": 0, // Black Rum
//     "2FSVMyqLldC36p0deIYvI9": 0, // Trust
//     "35JOZj5csZXE5AAyhhJPm9": 0, // Princess
//     "48PfgqTFnn1oo6FPbRGYci": 0, // Gospel Therapy
//     "2Tdkz4mLxN8szqcMeNWcI8": 0, // mememe
//     "7w09r53aPON8ZUvEAnPe94": 0, // Ghost
//     "75bLecYzbQpsnFMSWl055x": 0, // Bathroom Bitch
//     "62KDBtXUavG9gsDa1Bj3uu": 0, // SO Sick
//     "5PdZuVQMXk0q6Cw0AuwPov": 0, // NEVER FUCKING KNOW
//     "2eWz1ODTF9DcKikcwxsc9A": 0, // Papercut
//     "4dZajf6P1Mxk3gRfDjg3ZK": 0, // HUH
//     "1Y2583xYzwiEXDetAB7H1Q": 0, // Sex with a Ghost
//     "2AZP1drUawYrCTSo9lgSX0": 0, // Down The Rabbit Hole
//     "3KtKf4Nj004sozEJhq1N6q": 0, // Kiss Me Girl
//     "4ZtFanR9U6ndgddUvNcjcG": 0, // good 4 u
//     "1VPUpUwtbpoRVXt0txVU0w": 0, // S.O.B.
//     "2kS6td1yvmpNgZTt1q5pQq": 0, // Hayloft
//     "3xIIZTjLwmy0X1Amv5g5IT": 0, // Eagle
//     "74qc0EjjUi8Nzbq9pgS7Pc": 0, // Weight
//     "51FNfc26Vj9R7J1mCospQ3": 0, // Wish You Would
//     "276zciJ7Fg7Jk6Ta6QuLkp": 0, // Come Down
//     "2A9rFFPwsnhusCh8ZMBvYY": 0, // Nobody Speak
//     "0Dw9z44gXhplDh5HCWZIxP": 0, // You Oughta Know
//     "4Pz149y6KA6Q3RGwD1XUhz": 0, // Holy Water
//     "57Oi4yqY27uJzCyqFWIP5q": 0, // 3 Musketeers
//     "4e9eGQYsOiBcftrWXwsVco": 0, // Aerials
//     "1vgOqiI9YSONVN9NjH1Snw": 0, // dead yet
//     "4EpZ4eYuZOwPSSwyqpdHnJ": 0, // Sunflower
//     "4eAwB5pnKFTmsgc3zWoYO0": 0, // Fake It
//     "0hw2CGX8jaIpS4jGDn3dfa": 0, // Lachryma
//     "2frHN3k2l7UzpLQVgRRgqu": 0, // Chic Tweetz
//     "3vRYtf5xgPrYeVzAmqvzTd": 0, // The Salmon Dance
//     "7rbECVPkY5UODxoOUVKZnA": 0, // I Wonder
//     "07DhDvQq1HLq5W46GDeQU5": 0, // Cow Killers
//     "3AM5mBRomYW2ViQrRP4MXz": 0, // MORE JOY!
//     "0R3TWpoxAhT3HDXM7tpRzS": 0, // Ghostride
//     "7EZC6E7UjZe63f1jRmkWxt": 0, // Zombie
//   },
// },