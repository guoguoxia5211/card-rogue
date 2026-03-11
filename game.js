/**
 * 🃏 卡牌肉鸽 - 完整版 v0.2.0
 * 新增：卡牌升级、遗物系统、地图路径、更多卡牌
 */

// ==================== 卡牌数据库（30 张） ====================
const CARD_DATABASE = {
    // === 攻击牌（12 张） ===
    strike: {
        id: 'strike', name: '斩击', type: 'attack', cost: 1,
        effect: '造成 6 点伤害', damage: 6,
        upgrade: { damage: 9 }
    },
    heavy_blow: {
        id: 'heavy_blow', name: '重击', type: 'attack', cost: 2,
        effect: '造成 12 点伤害', damage: 12,
        upgrade: { damage: 16 }
    },
    double_strike: {
        id: 'double_strike', name: '连击', type: 'attack', cost: 1,
        effect: '造成 4 点伤害×2', hits: 2, damage: 4,
        upgrade: { damage: 6 }
    },
    fireball: {
        id: 'fireball', name: '火球术', type: 'attack', cost: 2,
        effect: '造成 15 点伤害', damage: 15,
        upgrade: { damage: 20 }
    },
    quick_strike: {
        id: 'quick_strike', name: '快速刺击', type: 'attack', cost: 0,
        effect: '造成 3 点伤害', damage: 3,
        upgrade: { damage: 5 }
    },
    cleave: {
        id: 'cleave', name: '顺劈斩', type: 'attack', cost: 2,
        effect: '造成 10 点伤害，抽 1 张牌', damage: 10, draw: 1,
        upgrade: { damage: 14 }
    },
    backstab: {
        id: 'backstab', name: '背刺', type: 'attack', cost: 1,
        effect: '造成 18 点伤害', damage: 18,
        upgrade: { damage: 24 }
    },
    flame_breath: {
        id: 'flame_breath', name: '烈焰吐息', type: 'attack', cost: 3,
        effect: '造成 8 点伤害×3', hits: 3, damage: 8,
        upgrade: { damage: 11 }
    },
    execute: {
        id: 'execute', name: '处决', type: 'attack', cost: 2,
        effect: '造成 20 点伤害，敌人生命<30% 时翻倍', damage: 20, execute: true,
        upgrade: { damage: 28 }
    },
    poison_dart: {
        id: 'poison_dart', name: '毒镖', type: 'attack', cost: 1,
        effect: '造成 4 点伤害，附加 3 层中毒', damage: 4, poison: 3,
        upgrade: { poison: 5 }
    },
    thunder_strike: {
        id: 'thunder_strike', name: '雷电打击', type: 'attack', cost: 2,
        effect: '造成 12 点伤害，连锁 2 个敌人', damage: 12, chain: 2,
        upgrade: { damage: 16 }
    },
    soul_drain: {
        id: 'soul_drain', name: '灵魂汲取', type: 'attack', cost: 2,
        effect: '造成 10 点伤害，恢复 5 生命', damage: 10, heal: 5,
        upgrade: { damage: 14, heal: 8 }
    },
    
    // === 技能牌（12 张） ===
    defend: {
        id: 'defend', name: '格挡', type: 'skill', cost: 1,
        effect: '获得 5 点格挡', block: 5,
        upgrade: { block: 8 }
    },
    focus: {
        id: 'focus', name: '专注', type: 'skill', cost: 0,
        effect: '抽 2 张牌', draw: 2,
        upgrade: { draw: 3 }
    },
    heal: {
        id: 'heal', name: '疗愈', type: 'skill', cost: 1,
        effect: '恢复 8 点生命', heal: 8,
        upgrade: { heal: 12 }
    },
    power_up: {
        id: 'power_up', name: '强化', type: 'skill', cost: 1,
        effect: '本回合攻击 +5', damageBuff: 5,
        upgrade: { damageBuff: 8 }
    },
    barrier: {
        id: 'barrier', name: '屏障', type: 'skill', cost: 2,
        effect: '获得 12 点格挡', block: 12,
        upgrade: { block: 16 }
    },
    meditate: {
        id: 'meditate', name: '冥想', type: 'skill', cost: 1,
        effect: '恢复 2 能量', energy: 2,
        upgrade: { energy: 3 }
    },
    adrenaline: {
        id: 'adrenaline', name: '肾上腺素', type: 'skill', cost: 0,
        effect: '抽 3 张牌，丢弃 1 张', draw: 3, discard: 1,
        upgrade: { draw: 4 }
    },
    time_stop: {
        id: 'time_stop', name: '时间停止', type: 'skill', cost: 3,
        effect: '本回合不受伤害', invincible: true,
        upgrade: { cost: 2 }
    },
    rage: {
        id: 'rage', name: '愤怒', type: 'skill', cost: 0,
        effect: '获得 3 格挡，抽 1 张牌', block: 3, draw: 1,
        upgrade: { block: 5 }
    },
    sacrifice: {
        id: 'sacrifice', name: '献祭', type: 'skill', cost: 0,
        effect: '失去 5 生命，抽 4 张牌', healthLoss: 5, draw: 4,
        upgrade: { healthLoss: 3 }
    },
    reflect: {
        id: 'reflect', name: '反射', type: 'skill', cost: 2,
        effect: '获得 8 格挡，反弹 5 伤害', block: 8, reflect: 5,
        upgrade: { block: 12, reflect: 8 }
    },
    clarity: {
        id: 'clarity', name: '澄思', type: 'skill', cost: 1,
        effect: '下回合能量 +2', nextTurnEnergy: 2,
        upgrade: { nextTurnEnergy: 3 }
    },
    
    // === 能力牌（6 张） ===
    strength: {
        id: 'strength', name: '力量', type: 'power', cost: 2,
        effect: '每回合开始攻击 +2', strength: 2,
        upgrade: { strength: 3 }
    },
    iron_wall: {
        id: 'iron_wall', name: '铁壁', type: 'power', cost: 2,
        effect: '每回合开始格挡 +3', blockPerTurn: 3,
        upgrade: { blockPerTurn: 5 }
    },
    bloodthirst: {
        id: 'bloodthirst', name: '嗜血', type: 'power', cost: 2,
        effect: '击杀敌人恢复 3 生命', healOnKill: 3,
        upgrade: { healOnKill: 5 }
    },
    energy_crystal: {
        id: 'energy_crystal', name: '能量水晶', type: 'power', cost: 3,
        effect: '每回合能量 +1', extraEnergy: 1,
        upgrade: { cost: 2 }
    },
    combo_master: {
        id: 'combo_master', name: '连击大师', type: 'power', cost: 2,
        effect: '每出 3 张牌，造成 10 伤害', comboDamage: 10,
        upgrade: { comboDamage: 15 }
    },
    phoenix_feather: {
        id: 'phoenix_feather', name: '凤凰羽毛', type: 'power', cost: 3,
        effect: '死亡时复活一次', revive: true,
        upgrade: { cost: 2 }
    }
};

// ==================== 遗物数据库（30 个） ====================
const RELIC_DATABASE = {
    // 常见遗物
    energy_potion: {
        id: 'energy_potion', name: '能量药水', rarity: 'common',
        effect: '战斗开始能量 +1',
        onBattleStart: (player) => { player.maxEnergy += 1; }
    },
    copper_coin: {
        id: 'copper_coin', name: '铜币', rarity: 'common',
        effect: '战斗胜利金币 +10',
        onVictory: (game) => { game.gold += 10; }
    },
    sharp_edge: {
        id: 'sharp_edge', name: '锐利边缘', rarity: 'common',
        effect: '攻击牌伤害 +1',
        damageBonus: 1
    },
    wooden_shield: {
        id: 'wooden_shield', name: '木盾', rarity: 'common',
        effect: '战斗开始获得 5 格挡',
        onBattleStart: (player) => { player.block += 5; }
    },
    // 罕见遗物
    energy_crystal_relic: {
        id: 'energy_crystal_relic', name: '能量水晶', rarity: 'uncommon',
        effect: '每回合能量 +1',
        onTurnStart: (player) => { player.energy += 1; }
    },
    vampire_ring: {
        id: 'vampire_ring', name: '吸血戒指', rarity: 'uncommon',
        effect: '攻击牌恢复 1 生命',
        onAttack: (player, damage) => { 
            player.health = Math.min(player.maxHealth, player.health + 1);
            return 1;
        }
    },
    dice: {
        id: 'dice', name: '幸运骰子', rarity: 'uncommon',
        effect: '战斗开始随机 3-8 能量',
        onBattleStart: (player) => {
            const random = Math.floor(Math.random() * 6) + 3;
            player.maxEnergy += random;
            player.energy += random;
        }
    },
    // 稀有遗物
    hourglass: {
        id: 'hourglass', name: '时间沙漏', rarity: 'rare',
        effect: '每 3 回合冻结敌人',
        freezeEvery: 3
    },
    phoenix_feather_relic: {
        id: 'phoenix_feather_relic', name: '凤凰羽毛', rarity: 'rare',
        effect: '死亡复活一次（恢复 50% 生命）',
        onDeath: (player) => {
            player.health = Math.floor(player.maxHealth * 0.5);
            return true; // 阻止死亡
        }
    },
    // 传说遗物
    infinity_blade: {
        id: 'infinity_blade', name: '无尽之刃', rarity: 'legendary',
        effect: '攻击牌不消耗能量',
        freeAttack: true
    }
};

// ==================== 敌人数据库 ====================
const ENEMY_DATABASE = {
    slime: {
        name: '史莱姆', emoji: '👾', health: 50, attack: 8,
        color: 'linear-gradient(135deg, #F44336, #B71C1C)',
        intents: ['attack', 'attack', 'buff']
    },
    goblin: {
        name: '哥布林', emoji: '👺', health: 40, attack: 12,
        color: 'linear-gradient(135deg, #4CAF50, #2E7D32)',
        intents: ['attack', 'attack', 'attack', 'buff']
    },
    skeleton: {
        name: '骷髅兵', emoji: '💀', health: 60, attack: 10,
        color: 'linear-gradient(135deg, #9E9E9E, #616161)',
        intents: ['attack', 'defend', 'attack', 'attack']
    },
    orc: {
        name: '兽人', emoji: '👹', health: 80, attack: 15,
        color: 'linear-gradient(135deg, #8BC34A, #558B2F)',
        intents: ['attack', 'attack', 'buff', 'attack']
    },
    mage: {
        name: '法师', emoji: '🧙', health: 45, attack: 18,
        color: 'linear-gradient(135deg, #9C27B0, #6A1B9A)',
        intents: ['attack', 'attack', 'attack', 'buff']
    },
    boss_dragon: {
        name: '恶龙', emoji: '🐉', health: 150, attack: 20,
        color: 'linear-gradient(135deg, #9C27B0, #4A148C)',
        isBoss: true,
        intents: ['attack', 'attack', 'buff', 'attack', 'attack']
    }
};

// ==================== 卡牌类 ====================
class Card {
    constructor(data, upgraded = false) {
        this.id = data.id;
        this.name = data.name;
        this.type = data.type;
        this.cost = data.cost;
        this.baseEffect = data.effect;
        this.damage = data.damage || 0;
        this.block = data.block || 0;
        this.heal = data.heal || 0;
        this.draw = data.draw || 0;
        this.hits = data.hits || 1;
        this.damageBuff = 0;
        this.energyRestore = data.energy || 0;
        this.invincible = data.invincible || false;
        this.healthLoss = data.healthLoss || 0;
        this.reflect = data.reflect || 0;
        this.nextTurnEnergy = data.nextTurnEnergy || 0;
        this.strength = data.strength || 0;
        this.blockPerTurn = data.blockPerTurn || 0;
        this.healOnKill = data.healOnKill || 0;
        this.extraEnergy = data.extraEnergy || 0;
        this.comboDamage = data.comboDamage || 0;
        this.revive = data.revive || false;
        this.poison = data.poison || 0;
        this.chain = data.chain || 0;
        this.execute = data.execute || false;
        this.discard = data.discard || 0;
        
        this.upgraded = upgraded;
        
        // 升级效果
        if (upgraded && data.upgrade) {
            if (data.upgrade.damage !== undefined) this.damage = data.upgrade.damage;
            if (data.upgrade.block !== undefined) this.block = data.upgrade.block;
            if (data.upgrade.heal !== undefined) this.heal = data.upgrade.heal;
            if (data.upgrade.draw !== undefined) this.draw = data.upgrade.draw;
            if (data.upgrade.damageBuff !== undefined) this.damageBuff = data.upgrade.damageBuff;
            if (data.upgrade.energy !== undefined) this.energyRestore = data.upgrade.energy;
            if (data.upgrade.nextTurnEnergy !== undefined) this.nextTurnEnergy = data.upgrade.nextTurnEnergy;
            if (data.upgrade.strength !== undefined) this.strength = data.upgrade.strength;
            if (data.upgrade.blockPerTurn !== undefined) this.blockPerTurn = data.upgrade.blockPerTurn;
            if (data.upgrade.healOnKill !== undefined) this.healOnKill = data.upgrade.healOnKill;
            if (data.upgrade.extraEnergy !== undefined) this.extraEnergy = data.upgrade.extraEnergy;
            if (data.upgrade.comboDamage !== undefined) this.comboDamage = data.upgrade.comboDamage;
            if (data.upgrade.poison !== undefined) this.poison = data.upgrade.poison;
            if (data.upgrade.chain !== undefined) this.chain = data.upgrade.chain;
            if (data.upgrade.cost !== undefined) this.cost = data.upgrade.cost;
        }
        
        // 更新效果文本
        this.updateEffectText();
    }
    
    updateEffectText() {
        let text = this.baseEffect;
        if (this.damage !== CARD_DATABASE[this.id].damage) {
            text = text.replace(/\d+/g, this.damage);
        }
        this.effect = text;
    }
    
    render(selectable = true) {
        const card = document.createElement('div');
        card.className = `card ${this.type}`;
        if (!selectable) card.style.opacity = '0.6';
        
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
    constructor(data, floor = 1) {
        this.name = data.name;
        this.emoji = data.emoji;
        this.maxHealth = data.health + (floor - 1) * 10;
        this.health = this.maxHealth;
        this.baseAttack = data.attack;
        this.attack = data.attack + (floor - 1) * 2;
        this.color = data.color;
        this.isBoss = data.isBoss || false;
        this.intents = data.intents || ['attack'];
        this.intentIndex = 0;
        this.currentIntent = 'attack';
        this.currentIntentValue = this.attack;
        this.poison = 0;
        this.weak = 0;
    }
    
    getNextIntent() {
        this.intentIndex = (this.intentIndex + 1) % this.intents.length;
        const intent = this.intents[this.intentIndex];
        
        if (intent === 'attack') {
            this.currentIntent = 'attack';
            this.currentIntentValue = this.weak > 0 ? Math.floor(this.attack * 0.5) : this.attack;
        } else if (intent === 'buff') {
            this.currentIntent = 'buff';
            this.currentIntentValue = 3;
            this.attack += 3;
        } else if (intent === 'defend') {
            this.currentIntent = 'defend';
            this.currentIntentValue = 10;
        }
        
        return { intent: this.currentIntent, value: this.currentIntentValue };
    }
    
    render() {
        const enemyEl = document.getElementById('enemy');
        const intentEl = document.getElementById('enemyIntent');
        
        enemyEl.style.background = this.color;
        enemyEl.querySelector('div:first-child').textContent = this.emoji;
        
        document.getElementById('enemyName').textContent = this.name;
        document.getElementById('enemyHealth').textContent = Math.max(0, this.health);
        document.getElementById('enemyMaxHealth').textContent = this.maxHealth;
        
        if (this.currentIntent === 'attack') {
            intentEl.textContent = `⚔️ ${this.currentIntentValue}`;
            intentEl.style.color = '#FF5252';
        } else if (this.currentIntent === 'buff') {
            intentEl.textContent = `💪 +3`;
            intentEl.style.color = '#FFD700';
        } else if (this.currentIntent === 'defend') {
            intentEl.textContent = `🛡️ ${this.currentIntentValue}`;
            intentEl.style.color = '#4CAF50';
        }
        
        // 中毒效果
        if (this.poison > 0) {
            intentEl.textContent += ` ☠️${this.poison}`;
        }
    }
    
    takeDamage(amount, game) {
        // 中毒伤害
        if (this.poison > 0) {
            this.health -= this.poison;
            game.showMessage(`中毒 -${this.poison}`);
        }
        
        this.health -= amount;
        this.render();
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
        this.drawPile = [];
        this.relics = [];
        this.strength = 0;
        this.blockPerTurn = 0;
        this.healOnKill = 0;
        this.extraEnergy = 0;
        this.comboCount = 0;
        this.comboDamage = 0;
        this.revive = false;
        this.nextTurnEnergyBonus = 0;
    }
    
    addCard(cardId, upgraded = false) {
        const cardData = CARD_DATABASE[cardId];
        if (cardData) {
            this.deck.push(new Card(cardData, upgraded));
        }
    }
    
    addCardToDeck(cardId, upgraded = false) {
        const cardData = CARD_DATABASE[cardId];
        if (cardData) {
            const card = new Card(cardData, upgraded);
            this.deck.push(card);
            this.drawPile.push(card);
        }
    }
    
    addRelic(relicId) {
        const relicData = RELIC_DATABASE[relicId];
        if (relicData && !this.relics.find(r => r.id === relicId)) {
            this.relics.push(relicData);
        }
    }
    
    startTurn() {
        // 能力牌效果
        if (this.blockPerTurn > 0) {
            this.block += this.blockPerTurn;
        }
        
        // 遗物效果
        this.relics.forEach(relic => {
            if (relic.onTurnStart) {
                relic.onTurnStart(this);
            }
        });
        
        // 能量恢复
        this.energy = this.maxEnergy + this.extraEnergy + this.nextTurnEnergyBonus;
        this.nextTurnEnergyBonus = 0;
        this.block = 0;
        this.comboCount = 0;
        
        // 抽牌前先确保 drawPile 有牌
        if (this.drawPile.length === 0 && this.discard.length > 0) {
            this.drawPile = [...this.discard];
            this.discard = [];
        }
        
        // 抽牌
        this.drawCards(5);
        
        game.updateUI();
        game.renderHand();
    }
    
    drawCards(count) {
        for (let i = 0; i < count; i++) {
            if (this.drawPile.length === 0) {
                if (this.discard.length === 0) break;
                this.drawPile = [...this.discard];
                this.discard = [];
            }
            
            if (this.drawPile.length > 0 && this.hand.length < 10) {
                const index = Math.floor(Math.random() * this.drawPile.length);
                const card = this.drawPile.splice(index, 1)[0];
                this.hand.push(card);
            }
        }
    }
    
    playCard(cardIndex) {
        const card = this.hand[cardIndex];
        
        // 能量检查（遗物效果）
        let canPlay = true;
        this.relics.forEach(relic => {
            if (relic.freeAttack && card.type === 'attack') {
                canPlay = true; // 攻击牌免费
            }
        });
        
        if (canPlay && this.energy < card.cost) {
            game.showMessage('⚡ 能量不足！');
            return false;
        }
        
        // 消耗能量
        if (card.cost > 0 && !(this.relics.find(r => r.freeAttack) && card.type === 'attack')) {
            this.energy -= card.cost;
        }
        
        // 连击计数
        this.comboCount++;
        if (this.comboDamage > 0 && this.comboCount % 3 === 0) {
            game.enemy.takeDamage(this.comboDamage, game);
            game.showMessage(`连击！-${this.comboDamage}`);
        }
        
        // 执行卡牌效果
        let totalDamage = 0;
        
        if (card.damage > 0) {
            totalDamage = (card.damage + this.strength) * card.hits;
            
            // 遗物伤害加成
            this.relics.forEach(relic => {
                if (relic.damageBonus) {
                    totalDamage += relic.damageBonus * card.hits;
                }
            });
            
            // 处决效果
            if (card.execute && game.enemy.health < game.enemy.maxHealth * 0.3) {
                totalDamage *= 2;
                game.showMessage('处决！伤害翻倍！');
            }
            
            const killed = game.enemy.takeDamage(totalDamage, game);
            
            if (killed) {
                // 嗜血效果
                if (this.healOnKill > 0) {
                    this.health = Math.min(this.maxHealth, this.health + this.healOnKill);
                    game.showMessage(`嗜血恢复 +${this.healOnKill}`);
                }
                
                game.winBattle();
                return true;
            }
        }
        
        if (card.block > 0) {
            this.block += card.block;
        }
        
        if (card.heal > 0 && !card.damage) {
            this.health = Math.min(this.maxHealth, this.health + card.heal);
        }
        
        if (card.draw > 0) {
            this.drawCards(card.draw);
        }
        
        if (card.energyRestore > 0) {
            this.energy += card.energyRestore;
        }
        
        if (card.damageBuff > 0) {
            // 本回合 buff，简化处理
            this.strength += card.damageBuff;
        }
        
        if (card.healthLoss > 0) {
            this.health -= card.healthLoss;
            if (this.health <= 0) {
                this.checkDeath();
            }
        }
        
        if (card.nextTurnEnergy > 0) {
            this.nextTurnEnergyBonus += card.nextTurnEnergy;
        }
        
        if (card.strength > 0) {
            this.strength += card.strength;
        }
        
        if (card.blockPerTurn > 0) {
            this.blockPerTurn += card.blockPerTurn;
        }
        
        if (card.healOnKill > 0) {
            this.healOnKill += card.healOnKill;
        }
        
        if (card.extraEnergy > 0) {
            this.extraEnergy += card.extraEnergy;
        }
        
        if (card.comboDamage > 0) {
            this.comboDamage += card.comboDamage;
        }
        
        if (card.revive) {
            this.revive = true;
        }
        
        if (card.poison > 0) {
            game.enemy.poison += card.poison;
        }
        
        if (card.discard > 0) {
            for (let i = 0; i < card.discard && this.hand.length > 0; i++) {
                const discardIndex = Math.floor(Math.random() * this.hand.length);
                this.discard.push(this.hand.splice(discardIndex, 1)[0]);
            }
        }
        
        // 吸血效果
        if (totalDamage > 0) {
            this.relics.forEach(relic => {
                if (relic.onAttack) {
                    const heal = relic.onAttack(this, totalDamage);
                    if (heal) {
                        game.showMessage(`吸血 +${heal}`);
                    }
                }
            });
        }
        
        // 卡牌移到弃牌堆
        this.hand.splice(cardIndex, 1);
        this.discard.push(card);
        
        game.updateUI();
        game.renderHand();
        
        return true;
    }
    
    checkDeath() {
        if (this.health <= 0) {
            // 凤凰羽毛复活
            if (this.revive) {
                this.health = Math.floor(this.maxHealth * 0.5);
                this.revive = false;
                game.showMessage('🔥 凤凰羽毛复活！');
                return true;
            }
            
            // 遗物复活效果
            for (let relic of this.relics) {
                if (relic.onDeath && relic.onDeath(this)) {
                    game.showMessage('✨ 复活！');
                    return true;
                }
            }
            
            return false; // 真的死了
        }
        return true;
    }
    
    render() {
        document.getElementById('healthBar').textContent = `${this.health}/${this.maxHealth}`;
        document.getElementById('healthBar').style.width = `${(this.health / this.maxHealth) * 100}%`;
        
        document.getElementById('blockBar').textContent = this.block;
        document.getElementById('blockBar').style.width = `${Math.min(100, this.block * 5)}%`;
        
        document.getElementById('energyBar').textContent = `${this.energy}/${this.maxEnergy + this.extraEnergy}`;
        document.getElementById('energyBar').style.width = `${(this.energy / (this.maxEnergy + this.extraEnergy)) * 100}%`;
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
        this.mapPath = [];
        this.currentNode = 0;
    }
    
    start() {
        this.player = new Player();
        // 初始卡组 - 添加到牌堆
        this.player.addCardToDeck('strike');
        this.player.addCardToDeck('strike');
        this.player.addCardToDeck('defend');
        this.player.addCardToDeck('defend');
        this.player.addCardToDeck('focus');
        
        this.floor = 1;
        this.gold = 0;
        this.turn = 1;
        this.gameOver = false;
        this.mapPath = this.generateMap();
        this.currentNode = 0;
        
        document.getElementById('startScreen').style.display = 'none';
        document.getElementById('gameOverScreen').style.display = 'none';
        document.getElementById('victoryScreen').style.display = 'none';
        
        this.updateUI();
        this.startBattle();
    }
    
    generateMap() {
        // 简化地图：每层一个敌人
        const nodes = [];
        for (let i = 1; i <= 10; i++) {
            nodes.push({
                type: i % 5 === 0 ? 'boss' : 'battle',
                floor: i
            });
        }
        return nodes;
    }
    
    startBattle() {
        this.inBattle = true;
        this.turn = 1;
        
        const node = this.mapPath[this.currentNode];
        const enemyKey = node.type === 'boss' ? 'boss_dragon' : 
                        ['slime', 'goblin', 'skeleton', 'orc', 'mage'][Math.floor(Math.random() * 5)];
        
        this.enemy = new Enemy(ENEMY_DATABASE[enemyKey], this.floor);
        this.enemy.getNextIntent();
        this.enemy.render();
        
        // 遗物效果
        this.player.relics.forEach(relic => {
            if (relic.onBattleStart) {
                relic.onBattleStart(this.player);
            }
        });
        
        this.player.startTurn();
        this.showMessage(`遭遇 ${this.enemy.name}！`);
    }
    
    renderHand() {
        const handArea = document.getElementById('handArea');
        handArea.innerHTML = '';
        
        this.player.hand.forEach((card, index) => {
            const canPlay = this.player.energy >= card.cost || 
                           (this.player.relics.find(r => r.freeAttack) && card.type === 'attack');
            const cardEl = card.render(canPlay);
            cardEl.onclick = () => this.playCard(index);
            handArea.appendChild(cardEl);
        });
    }
    
    playCard(index) {
        if (!this.inBattle || this.gameOver) return;
        this.player.playCard(index);
    }
    
    endTurn() {
        if (!this.inBattle || this.gameOver) return;
        
        // 敌人回合
        const intent = this.enemy.getNextIntent();
        if (intent.intent === 'attack') {
            let damage = intent.value;
            if (this.player.block > 0) {
                const blocked = Math.min(this.player.block, damage);
                this.player.block -= blocked;
                damage -= blocked;
            }
            
            if (damage > 0) {
                this.player.health -= damage;
                this.showMessage(`受到 ${damage} 点伤害！`);
            }
        } else if (intent.intent === 'defend') {
            this.enemy.block = (this.enemy.block || 0) + intent.value;
            this.showMessage(`${this.enemy.name} 获得 ${intent.value} 格挡！`);
        }
        
        // 检查玩家死亡
        if (!this.player.checkDeath()) {
            this.gameOver = true;
            this.showGameOver();
            return;
        }
        
        // 下一回合
        this.turn++;
        this.player.discard.push(...this.player.hand);
        this.player.hand = [];
        this.player.startTurn();
        
        this.showMessage(`第 ${this.turn} 回合`);
    }
    
    winBattle() {
        this.inBattle = false;
        const isBoss = this.enemy.isBoss;
        const goldReward = isBoss ? 100 : 20 + this.floor * 5;
        this.gold += goldReward;
        
        this.showMessage(`✨ 战斗胜利！金币 +${goldReward}`);
        
        setTimeout(() => {
            if (isBoss && this.floor >= 10) {
                this.showVictory();
            } else {
                this.currentNode++;
                if (this.currentNode >= this.mapPath.length) {
                    this.floor++;
                    this.mapPath = this.generateMap();
                    this.currentNode = 0;
                }
                this.updateUI();
                this.showRewardChoice();
            }
        }, 1500);
    }
    
    showRewardChoice() {
        // 三选一奖励
        const rewards = [];
        
        // 随机卡牌
        const cardKeys = Object.keys(CARD_DATABASE).filter(k => 
            CARD_DATABASE[k].type !== 'power' // 能力牌稀有，不常出现
        );
        const randomCard = cardKeys[Math.floor(Math.random() * cardKeys.length)];
        rewards.push({ type: 'card', id: randomCard, upgraded: Math.random() < 0.3 });
        
        // 随机遗物（如果有）
        if (Math.random() < 0.5) {
            const relicKeys = Object.keys(RELIC_DATABASE);
            const randomRelic = relicKeys[Math.floor(Math.random() * relicKeys.length)];
            rewards.push({ type: 'relic', id: randomRelic });
        }
        
        // 升级卡牌
        if (this.player.deck.length > 0) {
            rewards.push({ type: 'upgrade' });
        }
        
        // 如果不足 3 个，补充金币
        while (rewards.length < 3) {
            rewards.push({ type: 'gold', amount: 50 });
        }
        
        // 显示选择界面（简化：自动选择第一个）
        const reward = rewards[0];
        if (reward.type === 'card') {
            const cardData = CARD_DATABASE[reward.id];
            this.player.addCard(reward.id, reward.upgraded);
            this.showMessage(`获得 ${cardData.name}${reward.upgraded ? '+' : ''}！`);
        } else if (reward.type === 'relic') {
            const relicData = RELIC_DATABASE[reward.id];
            this.player.addRelic(reward.id);
            this.showMessage(`获得遗物 ${relicData.name}！`);
        } else if (reward.type === 'upgrade') {
            // 简化：随机升级一张牌
            const cardIndex = Math.floor(Math.random() * this.player.deck.length);
            const card = this.player.deck[cardIndex];
            if (!card.upgraded) {
                const newCard = new Card(CARD_DATABASE[card.id], true);
                this.player.deck[cardIndex] = newCard;
                this.showMessage(`${card.name} 升级为 ${card.name}+！`);
            }
        } else if (reward.type === 'gold') {
            this.gold += reward.amount;
            this.showMessage(`获得 ${reward.amount} 金币！`);
        }
        
        setTimeout(() => {
            this.startBattle();
        }, 1500);
    }
    
    updateUI() {
        document.getElementById('floor').textContent = `${this.floor}-${this.currentNode + 1}`;
        document.getElementById('gold').textContent = this.gold;
        
        // 显示遗物
        const relicContainer = document.getElementById('relics');
        if (relicContainer) {
            relicContainer.innerHTML = this.player.relics.map(r => 
                `<span style="font-size: 20px;" title="${r.effect}">${this.getRelicEmoji(r.id)}</span>`
            ).join(' ');
        }
        
        this.player.render();
    }
    
    getRelicEmoji(relicId) {
        const emojis = {
            energy_potion: '🧪',
            copper_coin: '🪙',
            sharp_edge: '🗡️',
            wooden_shield: '🛡️',
            energy_crystal_relic: '💎',
            vampire_ring: '💍',
            dice: '🎲',
            hourglass: '⏳',
            phoenix_feather_relic: '🪶',
            infinity_blade: '⚔️'
        };
        return emojis[relicId] || '✨';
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
        document.getElementById('finalScore').textContent = `到达层数：${this.floor}-${this.currentNode}`;
        document.getElementById('gameOverScreen').style.display = 'flex';
    }
    
    showVictory() {
        document.getElementById('victoryScreen').style.display = 'flex';
    }
}

// ==================== 游戏初始化 ====================
const game = new Game();
