"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.d2gsi = void 0;
const express = require("express");
const bodyParser = require("body-parser");
const eventEmitter = require("events");
var events = new eventEmitter();
var clients = [];
function gsi_client(ip, auth) {
    this.ip = ip;
    this.auth = auth;
    this.gamestate = {};
}
gsi_client.prototype.__proto__ = eventEmitter.prototype;
function Check_client(req, res, next) {
    for (var i = 0; i < clients.length; i++) {
        if (clients[i].ip == req.ip) {
            req.client = clients[i];
            return next();
        }
    }
    clients.push(new gsi_client(req.ip, req.body.auth));
    req.client = clients[clients.length - 1];
    req.client.gamestate = req.body;
    events.emit('newclient', clients[clients.length - 1]);
    next();
}
function Emit_all(prefix, obj, emitter) {
    Object.keys(obj).forEach(function (key) {
        emitter.emit(prefix + key, obj[key]);
    });
}
function Recursive_emit(prefix, changed, body, emitter) {
    Object.keys(changed).forEach(function (key) {
        if (typeof (changed[key]) == 'object') {
            if (body[key] != null) {
                Recursive_emit(prefix + key + ":", changed[key], body[key], emitter);
            }
        }
        else {
            if (body[key] != null) {
                if (typeof body[key] == 'object') {
                    Emit_all(prefix + key + ":", body[key], emitter);
                }
                else {
                    emitter.emit(prefix + key, body[key]);
                }
            }
        }
    });
}
function Process_changes(section) {
    return function (req, res, next) {
        if (req.body[section]) {
            Recursive_emit("", req.body[section], req.body, req.client);
        }
        next();
    };
}
function Update_gamestate(req, res, next) {
    req.client.gamestate = req.body;
    next();
}
function New_data(req, res) {
    req.client.emit('newdata', req.body);
    res.end();
}
function Check_auth(tokens) {
    return function (req, res, next) {
        if (tokens) {
            if (req.body.auth &&
                (req.body.auth.token == tokens ||
                    (tokens.constructor === Array &&
                        tokens.indexOf(req.body.auth.token) != -1))) {
                next();
            }
            else {
                console.log("Dropping message from IP: " + req.ip + ", no valid auth token");
                res.end();
            }
        }
        else {
            next();
        }
    };
}
class d2gsi {
    constructor(options) {
        options = options || {};
        var port = options.port || 3000;
        var tokens = options.tokens || null;
        var ip = options.ip || "0.0.0.0";
        var app = express();
        app.use(bodyParser.json());
        app.use(bodyParser.urlencoded({ extended: true }));
        app.post('/', Check_auth(tokens), Check_client, Update_gamestate, Process_changes('previously'), Process_changes('added'), New_data);
        var server = app.listen(port, ip, function () {
            console.log('Dota 2 GSI listening on port ' + server.address()['port']);
        });
        this.events = events;
        return this;
    }
}
exports.d2gsi = d2gsi;
