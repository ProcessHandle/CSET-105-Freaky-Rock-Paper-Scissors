window.addEventListener("DOMContentLoaded", () => {
    let nukedecider = Math.floor(Math.random() * 10) + 1
    const body = document.body
    const thumbnail = document.getElementById("Thumbnail")
    const btns = document.querySelectorAll("#buttons button")
    const nukebtn = document.getElementById("Nuke")
    const inputarea = document.getElementById("inputArea")
    const cpuarea = document.getElementById("ComputerArea")
    const bottext = document.getElementById("CpuText")
    const outputtext = document.getElementById("Output")
    const sidebar = document.getElementById("sidebar")
    const statlines = sidebar ? sidebar.querySelectorAll("p") : [] // Ternary to safely handle checking for the sidebar
    const botwins = statlines[0]
    const userwins = statlines[1]
    const gamesplayed = statlines[2]
    const rgh = sidebar ? sidebar.querySelector("h1") : null // Without the ternary : ? it seems to break. I wonder why that is
    const rglist = document.createElement("ul")
    rglist.id = "recentgames"
    rglist.style.listStyle = "none" // These two lines prevent overlapping outside the sidebar
    rglist.style.paddingLeft = "0"

    if (rgh && rgh.parentNode) { // This is stupid smh i hate that i have to use this for our list
        rgh.parentNode.insertBefore(rglist, rgh.nextSibling)
    }

    //                          Dynamic Vars
    //________________________________________________________
    let holdin = false
    let chose = false
    let active = null
    let offsetx = 0
    let offsety = 0
    let pick
    let botw = 0
    let userw = 0
    let played = 0
    //________________________________________________________
    

    const ot = {
        Rock: {
            Paper: false,
            Scissors: true,
            Nuke: false
        },
        Paper: {
            Rock: true,
            Scissors: false,
            Nuke: false
        },
        Scissors: {
            Rock: false,
            Paper: true,
            Nuke: false
        },
        Nuke: {
            Rock: true,
            Paper: true,
            Scissors: true,
            Nuke: false // Should not face itself but if it does return true so one can win otherwise it will have issues.
        }
    }

    let botsel = () => {
        let arr = ["Rock", "Paper", "Scissors"]
        if (nukedecider == 2) arr.push("Nuke")
        return arr[Math.floor(Math.random() * arr.length)]
    }

    let checkwin = (p, c) => {
        if (p == c) return "Tie"
        return ot[p][c] // Returns true/false depending on  the condition of the array.
    }

    let dohist = (winner, det) => {
        if (!rglist) return
        const li = document.createElement("li")
        li.innerHTML = `<strong>${played}. ${winner}</strong><br><a class="Freaky">${det}</a>`
        rglist.insertBefore(li, rglist.firstChild)
        while (rglist.children.length > 3) rglist.removeChild(rglist.lastChild)
    }

    btns.forEach(btn => {
        btn.addEventListener("mousedown", e => {
            if (chose) return // Skip since we already chose an option
            e.preventDefault()
            holdin = true
            active = btn
            const rect = btn.getBoundingClientRect()
            offsetx = e.clientX - rect.left
            offsety = e.clientY - rect.top
            btn.style.zIndex = 100
            btn.style.transition = "none"
        })
    })

    document.addEventListener("mousemove", e => {
        if (holdin && active) {
            active.style.position = "absolute"
            const x = e.pageX - offsetx
            const y = e.pageY - offsety
            active.style.left = x + "px"
            active.style.top = y + "px"
        }
    })

    document.addEventListener("mouseup", () => {
        if (active) {
            const brect = active.getBoundingClientRect()
            const arect = inputarea.getBoundingClientRect()
            const overlap = brect.left < arect.right && brect.right > arect.left && brect.top < arect.bottom && brect.bottom > arect.top
            if (overlap && !chose) {
                const sel = active
                pick = sel.id
                chose = true
                holdin = false
                sel.style.transition = "all 0.25s ease"
                sel.style.left = arect.left + arect.width / 2 - sel.offsetWidth / 2 + window.scrollX + "px"
                sel.style.top = arect.top + arect.height / 2 - sel.offsetHeight / 2 + window.scrollY + "px"
                const bot = botsel()
                if (bottext) bottext.textContent = "Freaky " + bot
                let cnew = null

                btns.forEach(b => {
                    if (b.id === bot) cnew = b.cloneNode(true)
                })

                if (cnew) {
                    const crect = cpuarea.getBoundingClientRect()

                    cnew.style.position = "absolute"
                    cnew.style.width = "200px"
                    cnew.style.height = "290px"
                    cnew.style.left = crect.left + crect.width / 2 - 100 + window.scrollX + "px" // Centering math
                    cnew.style.top = crect.top + crect.height / 2 - 145 + window.scrollY + "px" // Centering math
                    cnew.style.zIndex = 200 // Set to highest zindex rn
                    cnew.style.transition = "all 0.25s ease"
                    const p = cnew.querySelector("p")

                    if (bot == "Nuke") {
                        cnew.style.display = "inline"
                    }

                    if (p) {
                        p.style.fontWeight = "900"
                        p.style.color = "white"
                        p.style.webkitTextStroke = "tan 1px"
                        p.style.marginTop = "250px"
                        p.style.letterSpacing = "1.25px"
                        p.style.textAlign = "center"
                    }

                    document.body.appendChild(cnew)

                    setTimeout(() => {
                        cnew.remove() // Deletes after 3 seconds in sync with the other card deletion
                    }, 3000)
                }
                const res = checkwin(pick, bot)
                played++ // Index our played count
                let wname = ""
                let det = ""

                if (res == "Tie") {
                    outputtext.textContent = "It’s A Freaky Tie 💀"
                    wname = "Tie Game"
                    det = `Both used ${pick}`
                } else if (res) {
                    userw++
                    outputtext.textContent = "You Win Freakily!"
                    wname = "Freaky User Wins"
                    det = `Freaky ${pick} Beats Freaky ${bot}`
                    thumbnail.style.animationName = "SkibidiLose"

                    var tempx = window.scrollX
                    var tempy = window.scrollY
                    setTimeout(() => {
                        window.scrollTo(0, 0)
                        body.style.overflowY = "hidden"
                    }, 750);
                    setTimeout(() => {
                        thumbnail.style.animationName = "Skibidi"
                        body.style.overflowY = "auto"
                        window.scrollTo(tempx, tempy)
                    }, 3000);
                } else {
                    botw++
                    outputtext.textContent = "Freaky Computer Wins!"
                    wname = "Freaky Computer Wins"
                    det = `Freaky ${bot} Beats Freaky ${pick}`
                    thumbnail.style.animationName = "SkibidiWin"

                    var tempx = window.scrollX
                    var tempy = window.scrollY
                    setTimeout(() => {
                        window.scrollTo(0, 0)
                        body.style.overflowY = "hidden"
                    }, 750);
                    setTimeout(() => {
                        thumbnail.style.animationName = "Skibidi"
                        body.style.overflowY = "auto"
                        window.scrollTo(tempx, tempy)
                    }, 5000);
                }

                if (userwins) userwins.textContent = "Freaky User Wins: " + userw

                if (botwins) botwins.textContent = "[Ai] Freaky Computer Wins: " + botw

                if (gamesplayed) gamesplayed.textContent = "Freaky Games Played: " + played

                dohist(wname, det) // Log our match results

                setTimeout(() => { // Reset the bot card stage
                    sel.style.transition = ""
                    sel.style.position = "static"
                    sel.style.left = ""
                    sel.style.top = ""
                    chose = false
                    if (bottext) bottext.textContent = "This Bums Card Here"
                    outputtext.textContent = "Who Wins"
                    nukedecider = Math.floor(Math.random() * 5) + 1
                    if (nukedecider == 1) {
                        nukebtn.style.display = "inline"
                    } else {
                        nukebtn.style.display = "none"
                    }
                }, 3000)

            } else {
                active.style.transition = "all 0.25s ease"
                active.style.position = "static"
                active.style.left = ""
                active.style.top = ""

                setTimeout(() => {
                    if (active) active.style.transition = "" // No stale transitions here partner
                }, 260)
            }

            setTimeout(() => {
                if (active) active.style.zIndex = "" // Reset our zindex when we done
            }, 250)
        }

        holdin = false

        if (active) active.style.transition = "" // Reset to prevent stale transitions. Aka snail transitions smh
        active = null
    })
    if (nukedecider == 1 && nukebtn) {
        nukebtn.style.display = "inline"
    }
})