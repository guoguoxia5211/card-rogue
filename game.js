/**
 * 🃏 卡牌肉鸽 - 核心战斗系统 v0.1.0
 */

// ==================== 卡牌数据库 ====================
const CARD_DATABASE = {
    // 攻击牌
    strike: {
        id: 'strike',
        name: '斩击',
        type: 'attack',
        cost: 1,
        effect: '造成 6 点伤害',
        damage: 6,
        upgrade: { damage: 9 }
    },
    heavy_blow: {
        id: 'heavy_blow',
        name: '重击',
        type: 'attack',
        cost: 2,
        effect: '造成 12 点伤害',
        damage: 12,
        upgrade: { damage: 16 }
    },
    double_strike: {
        id: 'double_strike',
        name: '连击',
        type: 'attack',
        cost: 1,
        effect: '造成 4 点伤害×2',
        hits: 2,
        damage: 4,
        upgrade: { damage: 6 }
    },
    fireball: {
        id: 'fireball',
        name: '火球术',
        type: 'attack',
        cost: 2,
        effect: '造成 15 点伤害',
        damage: 15,
        upgrade: { damage: 20 }
    },
    
    // 技能牌
    defend: {
        id: 'defend',
        name: '格挡',
        type: 'skill',
        cost: 1,
        effect: '获得 5 点格挡',
        block: 5,
        upgrade: { block: 8 }
    },
    focus: {
        id: 'focus',
        name: '专注',
        type: 'skill',
        cost: 0,
        effect: '抽 2 张牌',
        draw: 2,
        upgrade: { draw: 3 }
    },
    heal: {
        id: 'heal',
        name: '疗愈',
        type: 'skill',
        cost: 1,
        effect: '恢复 8 点生命',
        heal: 8,
        upgrade: { heal: 12 }
    },
    power_up: {
        id: 'power_up',
        name: '强化',
        type: 'skill',
        cost: 1,
        effect: '本回合攻击 +5',
        damageBuff: 5,
        upgrade: { damageBuff: 8 }
    }
};

// ==================== 敌人数据库 ====================
const ENEMY_DATABASE = {
    slime: {
        name: '史莱姆',
        emoji: '👾',
        health: 50,
        attack: 8,
        color: 'linear-gradient(135deg, #F44336, #B71C1C)'
    },
    goblin: {
        name: '哥布林',
        emoji: '👺',
        health: 40,
        attack: 12,
        color: 'linear-gradient(135deg, #4CAF50, #2E7D32)'
    },
    skeleton: {
        name: '骷髅兵',
        emoji: '💀',
        health: 60,
        attack: 10,
        color: 'linear-gradient(135deg, #9E9E9E, #616161)'
    },
    orc: {
        name: '兽人',
        emoji: '👹',
        health: 80,
        attack: 15,
        color: 'linear-gradient(135deg, #8BC34A, #558B2F)'
    },
    boss_dragon: {
        name: '恶龙',
        emoji: '🐉',
        health: 150,
        attack: 20,
        color: 'linear-gradient(135deg, #9C27B0, #6A1B9A)',
        isBoss: true
    }
};

// ==================== 卡牌类 ====================
class Card {
    constructor(data, upgraded = false) {
        this.id = data.id;
        this.name = data.name;
        this.type = data.type;
        this.cost = data.cost;
        this.effect = data.effect;
        this.damage = data.damage || 0;
        this.block = data.block || 0;
        this.heal = data.heal || 0;
        this.draw = data.draw || 0;
        this.hits = data.hits || 1;
        this.damageBuff = data.damageBuff || 0;
        this.upgraded = upgraded;
        
        // 升级效果
        if (upgraded && data.upgrade) {
            if (data.upgrade.damage) this.damage = data.upgrade.damage;
            if (data.upgrade.block) this.block = data.upgrade.block;
            if (data.upgrade.heal) this.heal = data.upgrade.heal;
            if (data.upgrade.draw) this.draw = data.upgrade.draw;
            if (data.upgrade.damageBuff) this.damageBuff = data.upgrade.damageBuff;
        }
    }
    
    render() {
        const card = document.createElement('div');
        card.className = `card ${this.type}`;
        card.innerHTML = `
            <div class="card-cost">${this.cost}</div>
            <div class="card-name">${this.name}${this.upgraded ? '+' : ''}</div>
            <div class="card-effect">${this.effect}</div>
            <div class="card-type">${this.type === 'attack' ? '⚔️' : this.type === 'skill' ? '🛡️' : '✨'}</div>
        `;
        return card;
    }
}

// ==================== 敌人类 ====================
class Enemy {
    constructor(data) {
        this.name = data.name;
        this.emoji = data.emoji;
        this.maxHealth = data.health;
        this.health = data.health;
        this.attack = data.attack;
        this.color = data.color;
        this.isBoss = data.isBoss || false;
        this.intent = 'attack';
        this.intentValue = data.attack;
    }
    
    render() {
        const enemyEl = document.getElementById('enemy');
        const intentEl = document.getElementById('enemyIntent');
        
        enemyEl.style.background = this.color;
        enemyEl.querySelector('div:first-child').textContent = this.emoji;
        
        document.getElementById('enemyName').textContent = this.name;
        document.getElementById('enemyHealth').textContent = this.health;
        document.getElementById('enemyMaxHealth').textContent = this.maxHealth;
        
        // 意图显示
        if (this.intent === 'attack') {
            intentEl.textContent = `⚔️ ${this.intentValue}`;
            intentEl.style.color = '#FF5252';
        } else if (this.intent === 'buff') {
            intentEl.textContent = `💪 +${this.intentValue}`;
            intentEl.style.color = '#FFD700';
        } else if (this.intent === 'defend') {
            intentEl.textContent = `🛡️ ${this.intentValue}`;
            intentEl.style.color = '#4CAF50';
        }
    }
    
    takeDamage(amount) {
        this.health -= amount;
        this.render();
        
        // 伤害数字动画
        this.showDamageNumber(amount);
        
        return this.health <= 0;
    }
    
    showDamageNumber(amount) {
        const enemyEl = document.getElementById('enemy');
        const damageEl = document.createElement('div');
        damageEl.id = 'damageNumber';
        damageEl.textContent = `-${amount}`;
        damageEl.style.left = '50%';
        damageEl.style.top = '30%';
        enemyEl.appendChild(damageEl);
        
        setTimeout(() => damageEl.remove(), 1000);
    }
    
    chooseIntent(turn) {
        // 简单 AI：每 3 回合强化一次，其他时候攻击
        if (turn % 3 === 0 && !this.isBoss) {
            this.intent = 'buff';
            this.intentValue = 3;
        } else {
            this.intent = 'attack';
            // BOSS 伤害更高
            this.intentValue = this.isBoss ? this.attack + 5 : this.attack;
        }
    }
    
    executeIntent(player) {
        if (this.intent === 'attack') {
            // 格挡抵消
            let damage = this.intentValue;
            if (player.block > 0) {
                const blocked = Math.min(player.block, damage);
                player.block -= blocked;
                damage -= blocked;
            }
            
            if (damage > 0) {
                player.health -= damage;
                game.showMessage(`受到 ${damage} 点伤害！`);
            }
        } else if (this.intent === 'buff') {
            this.attack += this.intentValue;
            game.showMessage(`${this.name} 强化了！`);
        }
    }
}

// ==================== 玩家类 ====================
class Player {
    constructor() {
        this.maxHealth = 50;
        this.health = 50;
        this.block = 0;
        this.energy = 3;
        this.maxEnergy = 3;
        this.deck = [];
        this.hand = [];
        this.discard = [];
        this.damageBuff = 0;
    }
    
    addCard(cardId) {
        const cardData = CARD_DATABASE[cardId];
        if (cardData) {
            this.deck.push(new Card(cardData));
        }
    }
    
    startTurn() {
        this.energy = this.maxEnergy;
        this.block = 0;
        this.damageBuff = 0;
        
        // 抽牌
        this.drawCards(5);
        
        game.updateUI();
    }
    
    drawCards(count) {
        for (let i = 0; i < count; i++) {
            if (this.deck.length === 0) {
                // 重洗弃牌堆
                if (this.discard.length === 0) break;
                this.deck = [...this.discard];
                this.discard = [];
            }
            
            if (this.deck.length > 0 && this.hand.length < 10) {
                const index = Math.floor(Math.random() * this.deck.length);
                this.hand.push(this.deck.splice(index, 1)[0]);
            }
        }
        
        game.renderHand();
    }
    
    playCard(cardIndex) {
        const card = this.hand[cardIndex];
        
        if (this.energy < card.cost) {
            game.showMessage('⚡ 能量不足！');
            return false;
        }
        
        // 消耗能量
        this.energy -= card.cost;
        
        // 执行卡牌效果
        if (card.damage > 0) {
            const totalDamage = (card.damage + this.damageBuff) * card.hits;
            const killed = game.enemy.takeDamage(totalDamage);
            
            if (killed) {
                game.winBattle();
                return true;
            }
        }
        
        if (card.block > 0) {
            this.block += card.block;
        }
        
        if (card.heal > 0) {
            this.health = Math.min(this.maxHealth, this.health + card.heal);
        }
        
        if (card.draw > 0) {
            this.drawCards(card.draw);
        }
        
        if (card.damageBuff > 0) {
            this.damageBuff += card.damageBuff;
        }
        
        // 卡牌移到弃牌堆
        this.hand.splice(cardIndex, 1);
        this.discard.push(card);
        
        game.updateUI();
        game.renderHand();
        
        return true;
    }
    
    render() {
        document.getElementById('healthBar').textContent = `${this.health}/${this.maxHealth}`;
        document.getElementById('healthBar').style.width = `${(this.health / this.maxHealth) * 100}%`;
        
        document.getElementById('blockBar').textContent = this.block;
        document.getElementById('blockBar').style.width = `${Math.min(100, this.block * 5)}%`;
        
        document.getElementById('energyBar').textContent = `${this.energy}/${this.maxEnergy}`;
        document.getElementById('energyBar').style.width = `${(this.energy / this.maxEnergy) * 100}%`;
    }
}

// ==================== 游戏主类 ====================
class Game {
    constructor() {
        this.player = null;
        this.enemy = null;
        this.floor = 1;
        this.gold = 0;
        this.turn = 1;
        this.inBattle = false;
        this.gameOver = false;
    }
    
    start() {
        // 初始化玩家
        this.player = new Player();
        this.player.addCard('strike');
        this.player.addCard('strike');
        this.player.addCard('defend');
        this.player.addCard('defend');
        this.player.addCard('focus');
        
        // 重置状态
        this.floor = 1;
        this.gold = 0;
        this.turn = 1;
        this.gameOver = false;
        
        // 隐藏界面
        document.getElementById('startScreen').style.display = 'none';
        document.getElementById('gameOverScreen').style.display = 'none';
        document.getElementById('victoryScreen').style.display = 'none';
        
        this.updateUI();
        this.startBattle();
    }
    
    startBattle() {
        this.inBattle = true;
        this.turn = 1;
        
        // 生成敌人
        const enemyKey = this.floor % 5 === 0 ? 'boss_dragon' : 
                        ['slime', 'goblin', 'skeleton', 'orc'][Math.floor(Math.random() * 4)];
        this.enemy = new Enemy(ENEMY_DATABASE[enemyKey]);
        
        // 敌人选择意图
        this.enemy.chooseIntent(this.turn);
        this.enemy.render();
        
        // 玩家回合开始
        this.player.startTurn();
        
        this.showMessage(`遭遇 ${this.enemy.name}！`);
    }
    
    renderHand() {
        const handArea = document.getElementById('handArea');
        handArea.innerHTML = '';
        
        this.player.hand.forEach((card, index) => {
            const cardEl = card.render();
            cardEl.onclick = () => this.playCard(index);
            handArea.appendChild(cardEl);
        });
    }
    
    playCard(index) {
        if (!this.inBattle || this.gameOver) return;
        
        const success = this.player.playCard(index);
        if (success) {
            // 检查是否还有牌可出
            if (this.player.hand.length === 0 || this.player.energy === 0) {
                // 可以自动结束回合或提示玩家
            }
        }
    }
    
    endTurn() {
        if (!this.inBattle || this.gameOver) return;
        
        // 敌人回合
        this.enemy.executeIntent(this.player);
        
        // 检查玩家死亡
        if (this.player.health <= 0) {
            this.gameOver = true;
            this.showGameOver();
            return;
        }
        
        // 下一回合
        this.turn++;
        this.enemy.chooseIntent(this.turn);
        this.enemy.render();
        
        // 清理手牌
        this.player.discard.push(...this.player.hand);
        this.player.hand = [];
        
        this.player.startTurn();
        
        this.showMessage(`第 ${this.turn} 回合`);
    }
    
    winBattle() {
        this.inBattle = false;
        this.gold += this.enemy.isBoss ? 100 : 20 + this.floor * 5;
        
        this.showMessage('✨ 战斗胜利！');
        
        setTimeout(() => {
            if (this.enemy.isBoss && this.floor >= 5) {
                this.showVictory();
            } else {
                this.floor++;
                this.updateUI();
                this.showRewardChoice();
            }
        }, 1000);
    }
    
    showRewardChoice() {
        // 简化版：直接获得一张随机卡
        const cards = ['strike', 'defend', 'focus', 'heavy_blow', 'fireball', 'heal'];
        const randomCard = cards[Math.floor(Math.random() * cards.length)];
        this.player.addCard(randomCard);
        
        const cardData = CARD_DATABASE[randomCard];
        this.showMessage(`获得 ${cardData.name}！`);
        
        setTimeout(() => {
            this.startBattle();
        }, 1500);
    }
    
    updateUI() {
        document.getElementById('floor').textContent = this.floor;
        document.getElementById('gold').textContent = this.gold;
        this.player.render();
    }
    
    showMessage(text) {
        const msgEl = document.getElementById('message');
        msgEl.textContent = text;
        msgEl.style.opacity = '1';
        
        setTimeout(() => {
            msgEl.style.opacity = '0';
        }, 1500);
    }
    
    showGameOver() {
        document.getElementById('finalScore').textContent = `到达层数：${this.floor}`;
        document.getElementById('gameOverScreen').style.display = 'flex';
    }
    
    showVictory() {
        document.getElementById('victoryScreen').style.display = 'flex';
    }
}

// ==================== 游戏初始化 ====================
const game = new Game();
