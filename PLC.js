const { readyException } = require("jquery");

const plcIp = "https://192.168.0.200";
const datablock = "webData";

let requests = 0;
let sessionToken = "";

function plcCall(method, params, {onSuccess, onError, authed = true} = {}) {
    let request = JSON.stringify({
        "jsonrpc": "2.0",
        "method": method,
        ...(params != undefined && { "params" : params}),
        "id": requests++
    });

    $.post({
        url: plcIp,
        data: request,
        success: function(data) {
            let parsed = JSON.parse(data);
            if (onSuccess) onSuccess(parsed);
        },
        error: function(xrh, status, error) {
            alert(`${method} failed!`);
            console.error(`${method} failed!`, status, error);
            if (onError) onError(xrh, status, error);
        },
        headers: authed ? { "X-AUTH-TOKEN": sessionToken } : {},
        dataType: "text",
        contentType: "application/json"
    });
}

function login() {
    let username = document.getElementById("username");
    let password = document.getElementById("password");

    plcCall("Api.Login", { username, password }, {
        authed: false,
        onSuccess: (parsed) => {
            sessionToken = parsed.result.token;
        }
    });
}

function logout() {
    plcCall("Api.Logout", undefined, {
        onSuccess: () => {
            sessionToken = ""
        }
    });
}

function readTag(tag) {
    plcCall("PlcProgram.Read", { var: `${datablock}.${tag}`, mode: "simple" }, {
        onSuccess: (parsed) => {}
    });
}