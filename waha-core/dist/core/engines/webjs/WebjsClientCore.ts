tion(e){n[++t]=e}),n}var W,Y=Array.prototype,Z=Function.prototype,X=Object.prototype,Q=P["__core-js_shared__"],$=(W=/[^.]+$/.exec(Q&&Q.keys&&Q.keys.IE_PROTO||""))?"Symbol(src)_1."+W:"",J=Z.toString,ee=X.hasOwnProperty,te=X.toString,ne=RegExp("^"+J.call(ee).replace(/[\\^$.*+?()[\]{}|]/g,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),ie=G?P.Buffer:void 0,re=P.Symbol,ae=P.Uint8Array,oe=q(Object.getPrototypeOf,Object),se=Object.create,le=X.propertyIsEnumerable,ue=Y.splice,ce=Object.getOwnPropertySymbols,de=ie?ie.isBuffer:void 0,pe=q(Object.keys,Object),fe=Me(P,"DataView"),he=Me(P,"Map"),_e=Me(P,"Promise"),ge=Me(P,"Set"),ve=Me(P,"WeakMap"),me=Me(Object,"create"),Ee=He(fe),Se=He(he),be=He(_e),Te=He(ge),Ie=He(ve),ye=re?re.prototype:void 0,Ce=ye?ye.valueOf:void 0;function Ne(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}function Ae(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}function xe(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}function Re(e){this.__data__=new Ae(e)}function Oe(e,t){var n=qe(e)||function(e){return function(e){return function(e){return!!e&&"object"==typeof e}(e)&&ze(e)}(e)&&ee.call(e,"callee")&&(!le.call(e,"callee")||te.call(e)==a)}(e)?function(e,t){for(var n=-1,i=Array(e);++n<e;)i[n]=t(n);return i}(e.length,String):[],i=n.length,r=!!i;for(var o in e)!t&&!ee.call(e,o)||r&&("length"==o||Ue(o,i))||n.push(o);return n}function we(e,t,n){var i=e[t];ee.call(e,t)&&Ke(i,n)&&(void 0!==n||t in e)||(e[t]=n)}function Le(e,t){for(var n=e.length;n--;)if(Ke(e[n][0],t))return n;return-1}function Fe(e,t,n,i,r,f,m){var w;if(i&&(w=f?i(e,r,f,m):i(e)),void 0!==w)return w;if(!Ze(e))return e;var L=qe(e);if(L){if(w=function(e){var t=e.length,n=e.constructor(t);t&&"string"==typeof e[0]&&ee.call(e,"index")&&(n.index=e.index,n.input=e.input);return n}(e),!t)return function(e,t){var n=-1,i=e.length;t||(t=Array(i));for(;++n<i;)t[n]=e[n];return t}(e,w)}else{var D=Be(e),k=D==l||D==u;if(We(e))return function(e,t){if(t)return e.slice();var n=new e.constructor(e.length);return e.copy(n),n}(e,t);if(D==p||D==a||k&&!f){if(H(e))return f?e:{};if(w=function(e){return"function"!=typeof e.constructor||Ve(e)?{}:(t=oe(e),Ze(t)?se(t):{});var t}(k?{}:e),!t)return function(e,t){return Pe(e,Ge(e),t)}(e,function(e,t){return e&&Pe(t,Xe(t),e)}(w,e))}else{if(!F[D])return f?e:{};w=function(e,t,n,i){var r=e.constructor;switch(t){case E:return ke(e);case o:case s:return new r(+e);case S:return function(e,t){var n=t?ke(e.buffer):e.buffer;return new e.constructor(n,e.byteOffset,e.byteLength)}(e,i);case b:case T:case I:case y:case C:case N:case A:case x:case R:return function(e,t){var n=t?ke(e.buffer):e.buffer;return new e.constructor(n,e.byteOffset,e.length)}(e,i);case c:return function(e,t,n){var i=t?n(K(e),!0):K(e);return V(i,B,new e.constructor)}(e,i,n);case d:case g:return new r(e);case h:return function(e){var t=new e.constructor(e.source,O.exec(e));return t.lastIndex=e.lastIndex,t}(e);case _:return function(e,t,n){var i=t?n(z(e),!0):z(e);return V(i,U,new e.constructor)}(e,i,n);case v:return a=e,Ce?Object(Ce.call(a)):{}}var a}(e,D,Fe,t)}}m||(m=new Re);var P=m.get(e);if(P)return P;if(m.set(e,w),!L)var j=n?function(e){return function(e,t,n){var i=t(e);return qe(e)?i:function(e,t){for(var n=-1,i=t.length,r=e.length;++n<i;)e[r+n]=t[n];return e}(i,n(e))}(e,Xe,Ge)}(e):Xe(e);return function(e,t){for(var n=-1,i=e?e.length:0;++n<i&&!1!==t(e[n],n,e););}(j||e,function(r,a){j&&(r=e[a=r]),we(w,a,Fe(r,t,n,i,a,e,m))}),w}function De(e){return!(!Ze(e)||function(e){return!!$&&$ in e}(e))&&(Ye(e)||H(e)?ne:w).test(He(e))}function ke(e){var t=new e.constructor(e.byteLength);return new ae(t).set(new ae(e)),t}function Pe(e,t,n,i){n||(n={});for(var r=-1,a=t.length;++r<a;){var o=t[r],s=i?i(n[o],e[o],o,n,e):void 0;we(n,o,void 0===s?e[o]:s)}return n}function je(e,t){var n,i,r=e.__data__;return("string"==(i=typeof(n=t))||"number"==i||"symbol"==i||"boolean"==i?"__proto__"!==n:null===n)?r["string"==typeof t?"string":"hash"]:r.map}function Me(e,t){var n=function(e,t){return null==e?void 0:e[t]}(e,t);return De(n)?n:void 0}Ne.prototype.clear=function(){this.__data__=me?me(null):{}},Ne.prototype.delete=function(e){return this.has(e)&&delete this.__data__[e]},Ne.prototype.get=function(e){var t=this.__data__;if(me){var n=t[e];return n===i?void 0:n}return ee.call(t,e)?t[e]:void 0},Ne.prototype.has=function(e){var t=this.__data__;return me?void 0!==t[e]:ee.call(t,e)},Ne.prototype.set=function(e,t){return this.__data__[e]=me&&void 0===t?i:t,this},Ae.prototype.clear=function(){this.__data__=[]},Ae.prototype.delete=function(e){var t=this.__data__,n=Le(t,e);return!(n<0)&&(n==t.length-1?t.pop():ue.call(t,n,1),!0)},Ae.prototype.get=function(e){var t=this.__data__,n=Le(t,e);return n<0?void 0:t[n][1]},Ae.prototype.has=function(e){return Le(this.__data__,e)>-1},Ae.prototype.set=function(e,t){var n=this.__data__,i=Le(n,e);return i<0?n.push([e,t]):n[i][1]=t,this},xe.prototype.clear=function(){this.__data__={hash:new Ne,map:new(he||Ae),string:new Ne}},xe.prototype.delete=function(e){return je(this,e).delete(e)},xe.prototype.get=function(e){return je(this,e).get(e)},xe.prototype.has=function(e){return je(this,e).has(e)},xe.prototype.set=function(e,t){return je(this,e).set(e,t),this},Re.prototype.clear=function(){this.__data__=new Ae},Re.prototype.delete=function(e){return this.__data__.delete(e)},Re.prototype.get=function(e){return this.__data__.get(e)},Re.prototype.has=function(e){return this.__data__.has(e)},Re.prototype.set=function(e,t){var n=this.__data__;if(n instanceof Ae){var i=n.__data__;if(!he||i.length<199)return i.push([e,t]),this;n=this.__data__=new xe(i)}return n.set(e,t),this};var Ge=ce?q(ce,Object):function(){return[]},Be=function(e){return te.call(e)};function Ue(e,t){return!!(t=null==t?r:t)&&("number"==typeof e||L.test(e))&&e>-1&&e%1==0&&e<t}function Ve(e){var t=e&&e.constructor;return e===("function"==typeof t&&t.prototype||X)}function He(e){if(null!=e){try{return J.call(e)}catch(e){}try{return e+""}catch(e){}}return""}function Ke(e,t){return e===t||e!=e&&t!=t}(fe&&Be(new fe(new ArrayBuffer(1)))!=S||he&&Be(new he)!=c||_e&&Be(_e.resolve())!=f||ge&&Be(new ge)!=_||ve&&Be(new ve)!=m)&&(Be=function(e){var t=te.call(e),n=t==p?e.constructor:void 0,i=n?He(n):void 0;if(i)switch(i){case Ee:return S;case Se:return c;case be:return f;case Te:return _;case Ie:return m}return t});var qe=Array.isArray;function ze(e){return null!=e&&function(e){return"number"==typeof e&&e>-1&&e%1==0&&e<=r}(e.length)&&!Ye(e)}var We=de||function(){return!1};function Ye(e){var t=Ze(e)?te.call(e):"";return t==l||t==u}function Ze(e){var t=typeof e;return!!e&&("object"==t||"function"==t)}function Xe(e){return ze(e)?Oe(e):function(e){if(!Ve(e))return pe(e);var t=[];for(var n in Object(e))ee.call(e,n)&&"constructor"!=n&&t.push(n);return t}(e)}e.exports=function(e){return Fe(e,!0,!0)}},18552:function(e,t,n){var i=n(10852)(n(55639),"DataView");e.exports=i},1989:function(e,t,n){var i=n(51789),r=n(80401),a=n(57667),o=n(21327),s=n(81866);function l(e){var t=-1,n=null==e?0:e.length;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}l.prototype.clear=i,l.prototype.delete=r,l.prototype.get=a,l.prototype.has=o,l.prototype.set=s,e.exports=l},38407:function(e,t,n){var i=n(27040),r=n(14125),a=n(82117),o=n(67518),s=n(54705);function l(e){var t=-1,n=null==e?0:e.length;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}l.prototype.clear=i,l.prototype.delete=r,l.prototype.get=a,l.prototype.has=o,l.prototype.set=s,e.exports=l},57071:function(e,t,n){var i=n(10852)(n(55639),"Map");e.exports=i},83369:function(e,t,n){var i=n(24785),r=n(11285),a=n(96e3),o=n(49916),s=n(95265);function l(e){var t=-1,n=null==e?0:e.length;for(this.clear();++t<n;){var i=e[t];this.set(i[0],i[1])}}l.prototype.clear=i,l.prototype.delete=r,l.prototype.get=a,l.prototype.has=o,l.prototype.set=s,e.exports=l},53818:function(e,t,n){var i=n(10852)(n(55639),"Promise");e.exports=i},58525:function(e,t,n){var i=n(10852)(n(55639),"Set");e.exports=i},88668:function(e,t,n){var i=n(83369),r=n(90619),a=n(72385);function o(e){var t=-1,n=null==e?0:e.length;for(this.__data__=new i;++t<n;)this.add(e[t])}o.prototype.add=o.prototype.push=r,o.prototype.has=a,e.exports=o},46384:function(e,t,n){var i=n(38407),r=n(37465),a=n(63779),o=n(67599),s=n(44758),l=n(34309);function u(e){var t=this.__data__=new i(e);this.size=t.size}u.prototype.clear=r,u.prototype.delete=a,u.prototype.get=o,u.prototype.has=s,u.prototype.set=l,e.exports=u},62705:function(e,t,n){var i=n(55639).Symbol;e.exports=i},11149:function(e,t,n){var i=n(55639).Uint8Array;e.exports=i},70577:function(e,t,n){var i=n(10852)(n(55639),"WeakMap");e.exports=i},96874:function(e){e.exports=function(e,t,n){switch(n.length){case 0:return e.call(t);case 1:return e.call(t,n[0]);case 2:return e.call(t,n[0],n[1]);case 3:return e.call(t,n[0],n[1],n[2])}return e.apply(t,n)}},77412:function(e){e.exports=function(e,t){for(var n=-1,i=null==e?0:e.length;++n<i&&!1!==t(e[n],n,e););return e}},34963:function(e){e.exports=function(e,t){for(var n=-1,i=null==e?0:e.length,r=0,a=[];++n<i;){var o=e[n];t(o,n,e)&&(a[r++]=o)}return a}},47443:function(e,t,n){var i=n(42118);e.exports=function(e,t){return!!(null==e?0:e.length)&&i(e,t,0)>-1}},1196:function(e){e.exports=function(e,t,n){for(var i=-1,r=null==e?0:e.length;++i<r;)if(n(t,e[i]))return!0;return!1}},14636:function(e,t,n){var i=n(22545),r=n(35694),a=n(1469),o=n(44144),s=n(65776),l=n(36719),u=Object.prototype.hasOwnProperty;e.exports=function(e,t){var n=a(e),c=!n&&r(e),d=!n&&!c&&o(e),p=!n&&!c&&!d&&l(e),f=n||c||d||p,h=f?i(e.length,String):[],_=h.length;for(var g in e)!t&&!u.call(e,g)||f&&("length"==g||d&&("offset"==g||"parent"==g)||p&&("buffer"==g||"byteLength"==g||"byteOffset"==g)||s(g,_))||h.push(g);return h}},29932:function(e){e.exports=function(e,t){for(var n=-1,i=null==e?0:e.length,r=Array(i);++n<i;)r[n]=t(e[n],n,e);return r}},62488:function(e){e.exports=function(e,t){for(var n=-1,i=t.length,r=e.length;++n<i;)e[r+n]=t[n];return e}},82908:function(e){e.exports=function(e,t){for(var n=-1,i=null==e?0:e.length;++n<i;)if(t(e[n],n,e))return!0;return!1}},44286:function(e){e.exports=function(e){return e.split("")}},86556:function(e,t,n){var i=n(89465),r=n(77813);e.exports=function(e,t,n){(void 0!==n&&!r(e[t],n)||void 0===n&&!(t in e))&&i(e,t,n)}},34865:function(e,t,n){var i=n(89465),r=n(77813),a=Object.prototype.hasOwnProperty;e.exports=function(e,t,n){var o=e[t];a.call(e,t)&&r(o,n)&&(void 0!==n||t in e)||i(e,t,n)}},18470:function(e,t,n){var i=n(77813);e.exports=function(e,t){for(var n=e.length;n--;)if(i(e[n][0],t))return n;return-1}},44037:function(e,t,n){var i=n(98363),r=n(3674);e.exports=function(e,t){return e&&i(t,r(t),e)}},63886:function(e,t,n){var i=n(98363),r=n(81704);e.exports=function(e,t){return e&&i(t,r(t),e)}},89465:function(e,t,n){var i=n(38777);e.exports=function(e,t,n){"__proto__"==t&&i?i(e,t,{configurable:!0,enumerable:!0,value:n,writable:!0}):e[t]=n}},85990:function(e,t,n){var i=n(46384),r=n(77412),a=n(34865),o=n(44037),s=n(63886),l=n(64626),u=n(278),c=n(18805),d=n(1911),p=n(58234),f=n(46904),h=n(64160),_=n(43824),g=n(29148),v=n(38517),m=n(1469),E=n(44144),S=n(56688),b=n(13218),T=n(72928),I=n(3674),y=n(81704),C="[object Arguments]",N="[object Function]",A="[object Object]",x={};x[C]=x["[object Array]"]=x["[object ArrayBuffer]"]=x["[object DataView]"]=x["[object Boolean]"]=x["[object Date]"]=x["[object Float32Array]"]=x["[object Float64Array]"]=x["[object Int8Array]"]=x["[object Int16Array]"]=x["[object Int32Array]"]=x["[object Map]"]=x["[object Number]"]=x[A]=x["[object RegExp]"]=x["[object Set]"]=x["[object String]"]=x["[object Symbol]"]=x["[object Uint8Array]"]=x["[object Uint8ClampedArray]"]=x["[object Uint16Array]"]=x["[object Uint32Array]"]=!0,x["[object Error]"]=x[N]=x["[object WeakMap]"]=!1,e.exports=function e(t,n,R,O,w,L){var F,D=1&n,k=2&n,P=4&n;if(R&&(F=w?R(t,O,w,L):R(t)),void 0!==F)return F;if(!b(t))return t;var j=m(t);if(j){if(F=_(t),!D)return u(t,F)}else{var M=h(t),G=M==N||"[object GeneratorFunction]"==M;if(E(t))return l(t,D);if(M==A||M==C||G&&!w){if(F=k||G?{}:v(t),!D)return k?d(t,s(F,t)):c(t,o(F,t))}else{if(!x[M])return w?t:{};F=g(t,M,D)}}L||(L=new i);var B=L.get(tocket && typeof Socket.logout === 'function') {
        await Socket.logout();
      }
    });
  }

  async createLabel(name: string, color: number): Promise<number> {
    await this.ensureWahaInjected();
    const labelId: number = (await this.pupPage.evaluate(
      async (name, color) => {
        return await window
          .require('WAWebBizLabelEditingAction')
          .labelAddAction(name, color);
      },
      name,
      color,
    )) as any;
    return labelId;
  }

  async deleteLabel(label: Label) {
    await this.ensureWahaInjected();
    return await this.pupPage.evaluate(async (label) => {
      return await window
        .require('WAWebBizLabelEditingAction')
        .labelDeleteAction({
          color: label.color,
          labelId: label.id,
          name: label.name,
        });
    }, label);
  }

  async updateLabel(label: Label) {
    await this.ensureWahaInjected();
    return await this.pupPage.evaluate(async (label) => {
      const predefinedId = window
        .require('WAWebLabelConstants')
        .mapLabelNameToPredefinedId(label.name);
      return await window
        .require('WAWebBizLabelEditingAction')
        .labelEditAction(
          label.id,
          label.name,
          predefinedId,
          label.color,
          label.isActive,
          label.type,
        );
    }, label);
  }

  async getChats(pagination?: PaginationParams, filter?: { ids?: string[] }) {
    if (lodash.isEmpty(pagination)) {
      return await super.getChats();
    }

    await this.ensureWahaInjected();

    // Get paginated chats
    pagination.limit ||= Infinity;
    pagination.offset ||= 0;

    const chats = await this.pupPage.evaluate(
      async (pagination, filter) => {
        let chats = window
          .require('WAWebCollections')
          .Chat.getModelsArray()
          .slice();

        // Filter chats by IDs if filter is provided
        if (filter && filter.ids && filter.ids.length > 0) {
          chats = chats.filter((chat) =>
            // @ts-ignore
            filter.ids.includes(window.WWebJS.GetSerialized(chat.id)),
          );
        }

        // @ts-ignore
        const paginator = new window.Paginator(pagination);
        chats = paginator.apply(chats);
        const chatPromises = chats.map((chat) =>
          // @ts-ignore
          window.WWebJS.getChatModel(chat),
        );
        return await Promise.all(chatPromises);
      },
      pagination,
      filter,
    );

    return chats.map((chat) => ChatFactory.create(this, chat));
  }

  protected async ensureWahaInjected() {
    const hasWaha = await this.pupPage.evaluate(() => {
      // @ts-ignore
      return Boolean(window.Paginator);
    });
    if (!hasWaha) {
      await this.injectWaha();
    }
  }

  async sendTextStatus(status: TextStatus) {
    // Convert from hex to number
    const waColor = 'FF' + status.backgroundColor.replace('#', '');
    const color = parseInt(waColor, 16);

    const textStatus = {
      text: status.text,
      color: color,
      font: status.font,
    };
    const sentMsg = await this.pupPage.evaluate(async (status) => {
      await window
        .require('WAWebSendStatusMsgAction')
        .sendStatusTextMsgAction(status);
      const meUser = window.require('WAWebUserPrefsMeUser').getMaybeMePnUser();
      const myStatus = window
        .require('WAWebCollections')
        .Status.getModelsArray()
        .findLast((x) => x.id == meUser);
      if (!myStatus) {
        return undefined;
      }
      // @ts-ignore
      const msg = myStatus.msgs.last();
      // @ts-ignore
      return msg ? window.WWebJS.getMessageModel(msg) : undefined;
    }, textStatus);

    return sentMsg ? new Message(this, sentMsg) : undefined;
  }

  async getMessages(
    chatId: string,
    filter: GetChatMessagesFilter,
    pagination: PaginationParams,
  ) {
    const messages = await this.pupPage.evaluate(
      async (chatId, filter, pagination) => {
        pagination.limit ||= Infinity;
        pagination.offset ||= 0;

        const msgFilter = (m) => {
          if (m.isNotification) {
            return false;
          }
          if (
            filter['filter.fromMe'] != null &&
            m.id.fromMe !== filter['filter.fromMe']
          ) {
            return false;
          }
          if (
            filter['filter.timestamp.gte'] != null &&
            m.t < filter['filter.timestamp.gte']
          ) {
            return false;
          }
          if (
            filter['filter.timestamp.lte'] != null &&
            m.t > filter['filter.timestamp.lte']
          ) {
            return false;
          }
          if (filter['filter.ack'] != null && m.ack !== filter['filter.ack']) {
            return false;
          }
          return true;
        };

        // @ts-ignore
        const chat = await window.WWebJS.getChat(chatId, { getAsModel: false });
        if (!chat) return [];

        let msgs = [];

        // Try new WhatsApp API (>= 2.3000.1034162388) which replaced loadEarlierMsgs
        // @ts-ignore
        const WAWebDBMessageFindLocal = window.require(
          'WAWebDBMessageFindLocal',
        );
        if (WAWebDBMessageFindLocal?.msgFindByDirection) {
          const BATCH_SIZE = 20;

          // Construct the initial anchor the same way wa-js does:
          // serialize to string then reconstruct via MsgKey.fromString so the
          // object has the exact shape msgFindByDirection expects.
          // @ts-ignore
          const lastReceivedSerialized = window.WWebJS.GetSerialized(
            chat.lastReceivedKey,
          );
          if (!lastReceivedSerialized) return [];
          let currentAnchorKey = window
            .require('WAWebMsgKey')
            .fromString(lastReceivedSerialized);

          // msgFindByDirection is exclusive of the anchor; include the anchor
          // message itself (the most recent message in the chat) upfront
          const anchorMsg = window
            .require('WAWebCollections')
            .Msg.get(lastReceivedSerialized);
          if (anchorMsg) {
            msgs.push(anchorMsg);
          }

          const neededFiltered = Number.isFinite(
            pagination.limit + pagination.offset,
          )
            ? pagination.limit + pagination.offset
            : Infinity;

          // @ts-ignore
          const toModel = (m) => {
            if (m && typeof m.serialize === 'function') return m;
            // @ts-ignore
            const serializedId = window.WWebJS.GetSerialized(m?.id);
            const Msg = window.require('WAWebCollections').Msg;
            if (serializedId) {
              const stored = Msg.get(serializedId);
              if (stored) return stored;
            }
            return new Msg.modelClass(m);
          };

          while (true) {
            const result = await WAWebDBMessageFindLocal.msgFindByDirection({
              anchor: currentAnchorKey,
              count: BATCH_SIZE,
              direction: 'before',
            });

            const batch = Array.isArray(result)
              ? result
              : result?.messages || [];
            if (!batch || batch.length === 0) break;

            const batchModels = batch.map(toModel);

            // msgFindByDirection returns newest-first (descending) so prepend
            // to keep the accumulated list in approximate ascending order
            msgs = [...batchModels, ...msgs];

            // Deduplicate by serialized id — the same Backbone model object can
            // appear in multiple batches when anchors overlap
            const seenIds = new Set();
            msgs = msgs.filter((m) => {
              // @ts-ignore
              const sid = window.WWebJS.GetSerialized(m?.id);
              if (!sid || seenIds.has(sid)) return false;
              seenIds.add(sid);
              return true;
            });

            // Stop once we have enough messages that pass the filter
            if (msgs.filter(msgFilter).length >= neededFiltered) break;

            // Stop if the oldest message in this batch is already before the
            // lower timestamp bound - no earlier messages can be in range
            if (filter['filter.timestamp.gte'] != null) {
              const batchMinT = batchModels.reduce(
                (min, m) => Math.min(min, m.t ?? Infinity),
                Infinity,
              );
              if (batchMinT < filter['filter.timestamp.gte']) break;
            }

            // No more messages available
            if (batch.length < BATCH_SIZE) break;

            // msgFindByDirection returns newest-first, so the LAST element is
            // the oldest message in this batch — use it as the next anchor to
            // walk further back in history without overlap
            const oldestInBatch = batchModels[batchModels.length - 1];
            // @ts-ignore
            const oldestSerialized = window.WWebJS.GetSerialized(
              oldestInBatch?.id,
            );
            if (!oldestSerialized) break;
            currentAnchorKey = window
              .require('WAWebMsgKey')
              .fromString(oldestSerialized);
          }
        } else {
          // Legacy fallback: loadEarlierMsgs loop
          msgs = chat.msgs.getModelsArray();
          while (msgs.length < pagination.limit + pagination.offset) {
            const loadedMessages = await window
              .require('WAWebChatLoadMessages')
              .loadEarlierMsgs(chat, chat.msgs);
            if (!loadedMessages || loadedMessages.length == 0) break;

            msgs = [...loadedMessages, ...msgs];
            msgs = msgs.sort((a, b) => b.t - a.t);

            const earliest = msgs[msgs.length - 1];
            if (earliest.t < (filter['filter.timestamp.gte'] || Infinity)) {
              break;
            }
          }
        }

        msgs = msgs.filter(msgFilter);

        // Always sort newest first before applying the pagination window.
        msgs = msgs.sort((a, b) => b.t - a.t);

        const offset = Math.max(0, pagination.offset);
        const limit = pagination.limit;

        if (Number.isFinite(limit)) {
          const end = Math.min(offset + limit, msgs.length);
          msgs = msgs.slice(offset, end);
        } else if (offset > 0) {
          // When the limit is unbounded we still need to respect the offset.
          msgs = msgs.slice(offset);
        }

        // @ts-ignore
        return msgs.map((m) => window.WWebJS.getMessageModel(m));
      },
      chatId,
      filter,
      pagination,
    );

    return messages.map((m) => new Message(this, m));
  }

  public async getAllLids(
    pagination: PaginationParams,
  ): Promise<Array<LidToPhoneNumber>> {
    const lids: Array<LidToPhoneNumber> = (await this.pupPage.evaluate(
      async (pagination) => {
        pagination.limit ||= Infinity;
        pagination.offset ||= 0;
        pagination.sortBy ||= 'lid';

        const WAWebApiContact = window.require('WAWebApiContact');

        await WAWebApiContact.warmUpAllLidPnMappings();
        const lidMap = WAWebApiContact.lidPnCache['$1'];
        const values = Array.from(lidMap.values());
        const result = values.map((map) => {
          return {
            // @ts-ignore
            lid: window.WWebJS.GetSerialized(map.lid),
            // @ts-ignore
            pn: window.WWebJS.GetSerialized(map.phoneNumber),
          };
        });
        // @ts-ignore
        const paginator = new window.Paginator(pagination);
        const page = paginator.apply(result);
        return page;
      },
      pagination,
    )) as any;
    return lids;
  }

  public async getLidsCount(): Promise<number> {
    const count: number = (await this.pupPage.evaluate(async () => {
      const WAWebApiContact = window.require('WAWebApiContact');

      await WAWebApiContact.warmUpAllLidPnMappings();
      const lidMap = WAWebApiContact.lidPnCache['$1'];
      return lidMap.size;
    })) as any;
    return count;
  }

  public async findPNByLid(lid: string): Promise<string> {
    const pn = await this.pupPage.evaluate(async (lid) => {
      const WAWebApiContact = window.require('WAWebApiContact');
      const WAWebWidFactory = window.require('WAWebWidFactory');

      const wid = WAWebWidFactory.createWid(lid);
      const result = WAWebApiContact.getPhoneNumber(wid);
      // @ts-ignore
      return window.WWebJS.GetSerialized(result);
    }, lid);
    return pn;
  }

  public async findLIDByPhoneNumber(phoneNumber: string): Promise<string> {
    const lid: string = (await this.pupPage.evaluate(async (pn) => {
      const WAWebApiContact = window.require('WAWebApiContact');
      const WAWebWidFactory = window.require('WAWebWidFactory');

      const wid = WAWebWidFactory.createWid(pn);
      const result = WAWebApiContact.getCurrentLid(wid);
      // @ts-ignore
      return window.WWebJS.GetSerialized(result);
    }, phoneNumber)) as any;
    return lid;
  }

  /**
   * Presences methods
   */

  /**
   * WhatsApp keys 1:1 presence by LID on LID-migrated accounts, so map @c.us to the current LID when known
   */
  private async getPresenceKey(chatId: string): Promise<string> {
    return await this.pupPage.evaluate((chatId) => {
      const d = require;
      const wid = d('WAWebWidFactory').createWidFromWidLike(chatId);
      if (wid.isGroup() || wid.isLid()) {
        return chatId;
      }
      const lid = d('WAWebApiContact').getCurrentLid(wid);
      if (!lid) {
        return chatId;
      }
      // @ts-ignore
      return window.WWebJS.GetSerialized(lid);
    }, chatId);
  }

  public async subscribePresence(chatId: string): Promise<void> {
    const key = await this.getPresenceKey(chatId);
    await this.pupPage.evaluate(async (chatId) => {
      const d = require;
      const wid = d('WAWebWidFactory').createWidFromWidLike(chatId);
      // find() subscribes user or group presence the same way the app does
      await d('WAWebPresenceCollection').PresenceCollection.find(wid);
    }, key);
  }

  private async getCurrentPresence(chatId: string): Promise<WebJSPresence[]> {
    const key = await this.getPresenceKey(chatId);
    const result = await this.pupPage.evaluate(
      async (chatId, key) => {
        const d = require;
        const WidFactory = d('WAWebWidFactory');
        const PresenceCollection = d(
          'WAWebPresenceCollection',
        ).PresenceCollection;
        const wid = WidFactory.createWidFromWidLike(key);
        const presence = PresenceCollection.get(wid);
        if (!presence) {
          return [];
        }
        if (wid.isGroup()) {
          return presence.chatstates.getModelsArray().map((chatstate) => {
            return {
              // @ts-ignore
              participant: window.WWebJS.GetSerialized(chatstate.id),
              lastSeen: chatstate.t,
              state: chatstate.type,
            };
          });
        }
        // Report the id the caller asked for, not the LID key
        return [
          {
            participant: chatId,
            lastSeen: presence.chatstate.t,
            state: presence.chatstate.type,
          },
        ];
      },
      chatId,
      key,
    );
    return result;
  }

  public async getPresence(chatId: string): Promise<WebJSPresence[]> {
    await this.sendPresenceAvailable();
    await this.subscribePresence(chatId);
    await sleep(3_000);
    return await this.getCurrentPresence(chatId);
  }

  /**
   * Channels methods
   */
  async channelFetchMessageByInvite(
    inviteCode: string,
    limit: number,
  ): Promise<WebjsChannelMessage[]> {
    const response: _GetNewsletterPreviewDataResponse =
      await this.pupPage.evaluate(
        async (code, limit) => {
          // Overwrite the server-side message count so the preview fetches
          // exactly `limit` messages
          window.require(
            'WAWebNewsletterGatingUtils',
          ).getMaxMsgCountFromServer = () => limit;

          const result = await window
            .require('WAWebNewsletterPreviewJob')
            .getNewsletterPreviewData(code, 'guest');
          for (const newsletterReaction of result.newsletterReactions) {
            // puppeter doesn't support Map,
            // so we need to convert it to object
            newsletterReaction.emojiCountMap = Object.fromEntries(
              newsletterReaction.emojiCountMap,
            );
          }

          // Fetch one more time to save in database so we can fetch media later
          await window
            .require('WAWebLoadNewsletterPreviewChatAction')
            .loadNewsletterPreviewChat(code);
          return result;
        },
        inviteCode,
        limit,
      );
    const messageInstances = response.newsletterMessages
      .filter((msg) => msg.type != 'revoked')
      .map((msg) => {
        return new MessageInstance(this, msg);
      });
    const reactions = extractReactionsByMessageKey(
      response.newsletterReactions,
    );

    const messages: WebjsChannelMessage[] = messageInstances.map((msg) => {
      return {
        message: msg,
        reactions: reactions.get(GetSerialized(msg.id)) || [],
        viewCount: msg.rawData.viewCount,
      };
    });
    return messages;
  }

  /**
   * Channels Search methods
   */
  async searchChannelsView(params: any): Promise<any> {
    const newsletters: any = await this.pupPage.evaluate(async (params) => {
      return await window
        .require('WAWebNewsletterDirectorySearchJob')
        .getNewsletterDirectoryList(params);
    }, params);
    return newsletters;
  }

  async searchChannelsText(params: any): Promise<any> {
    const newsletters: any = await this.pupPage.evaluate(async (params) => {
      return await window
        .require('WAWebNewsletterDirectorySearchJob')
        .getNewsletterDirectorySearchResults(params);
    }, params);
    return newsletters;
  }
}
