import sanitizeHtml from "sanitize-html"

export function sanitizeInput(input) {
    for (const [key, value] of Object.entries(input)) {
        if (typeof value === 'string') {
            input[key] = sanitizeHtml(value,{allowedTags:['b'],allowedAttributes:{}});
            // console.log(input)
        }
        else {
            input[key] = value
        }
    }

    return input
}