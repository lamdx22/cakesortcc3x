// GameManager.js
import { _decorator, Component } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {
    // Your properties here
    // @property({ type: Label })
    // public gameLabel = null;

    start() {
        console.log("GameManager has started.");
    }
}