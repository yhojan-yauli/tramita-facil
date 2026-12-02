n soe(this,function(e){return qY.send(UY.SET,"/updates/repair_configuration"),[2]})}),(0,em._)(Ape,kd,function(e){var t;return soe(this,function(n){return t=e.payload,qY.send(UY.GET,xz,t,function(t){t.hasOwnProperty("payload")&&dispatchAction(e,{type:Pd,payload:t.payload})}),[2]})}),(0,em._)(Ape,rs,function(e){var t,n,i,r,a,o;return soe(this,function(s){switch(s.label){case 0:return[4,nae()];case 1:return t=s.sent(),(n=uP(t))&&(i=new z0(n),r=IJ(t),i.isWheel()&&(e.payload?(a=NJ(t),o=p0(t),iZ(a||r,n,o,e.dispatchReference)):iZ(null,n,null,e.dispatchReference))),[2]}})}),(0,em._)(Ape,Cs,function(e){var t,n,i,r;return soe(this,function(a){switch(a.label){case 0:return[4,nae()];case 1:return t=a.sent(),n=t.device,i=t.app,r=t.appState,[4,Xre({type:Ns,payload:{toUpdate:e.payload,device:n,app:i,appState:r}})];case 2:return a.sent(),[2]}})}),(0,em._)(Ape,es,function(e){var t,n;return soe(this,function(i){switch(i.label){case 0:return[4,nae()];case 1:return t=i.sent(),n=t.app,[4,Xre({type:ts,payload:{coachMark:e.payload,app:n}})];case 2:return i.sent(),[2]}})}),(0,em._)(Ape,wo,function(e){var t,n,i;return soe(this,function(r){switch(r.label){case 0:return[4,nae()];case 1:return t=r.sent(),n=t.appState,i=t.device,[4,Xre({type:Lo,payload:{newEffect:e.payload,appState:n,device:i}})];case 2:return r.sent(),[2]}})}),(0,em._)(Ape,bs,function(e){var t,n,i,r,a,o,s,l;return soe(this,function(u){switch(u.label){case 0:return _pe.isAvailable()?[4,Ode(UY.GET,xz,{packages:[Lz]})]:[3,3];case 1:return r=u.sent(),(a=null==r||null===(i=r.payload)||void 0===i?void 0:i.packages)?[4,Xre({type:Pd,payload:{packages:a}})]:[3,3];case 2:u.sent(),u.label=3;case 3:return(null===(n=e.payload)||void 0===n||null===(t=n.features)||void 0===t?void 0:t.lps_strings_enabled)?[4,eae(Gpe)]:[3,6];case 4:return s=u.sent(),(l=null==s||null===(o=s.payload)||void 0===o?void 0:o.packages)?[4,Xre({type:Pd,payload:{packages:l}})]:[3,6];case 5:u.sent(),u.label=6;case 6:return[2]}})}),Ape);function Ype(e){return new Promise(function(t){qY.send(UY.GET,"/applications/all",{applicationInfos:e},function(e){t(e.payload)})})}var Zpe;const Xpe=(Zpe={},(0,em._)(Zpe,Xs,function(e){var t;return soe(this,function(n){return t={application_path:e.payload.path},e.payload.name&&(t.name=e.payload.name),qY.send(UY.SET,Oq,t),[2]})}),(0,em._)(Zpe,Qs,function(e){var t;return soe(this,function(n){return t=(0,Wr._)({},e.payload),qY.send(UY.SET,Oq,t),[2]})}),(0,em._)(Zpe,$s,function(e){var t;return soe(this,function(n){return t={applicationId:e.payload},qY.send(UY.REMOVE,Oq,t),[2]})}),(0,em._)(Zpe,Zs,function(){return soe(this,function(e){return qY.send(UY.SET,Lq,null),[2]})}),(0,em._)(Zpe,Js,function(e){var t;return soe(this,function(n){return t={applicationId:e.payload.applicationId,isDisabled:e.payload.disabled},qY.send(UY.SET,"/application/disable",t),[2]})}),(0,em._)(Zpe,tl,function(e){var t,n;return soe(this,function(i){switch(i.label){case 0:return i.trys.push([0,3,,4]),[4,eae(Ype,e.payload.applicationInfos)];case 1:return t=i.sent(),[4,Xre({type:rl,payload:t})];case 2:return i.sent(),[3,4];case 3:return n=i.sent(),console.error(n),[3,4];case 4:return[2]}})}),(0,em._)(Zpe,al,function(e){return soe(this,function(t){return qY.send(UY.GET,"/mixline/installed",function(t){dispatchAction(e,{type:ol,payload:null==t?void 0:t.payload})}),[2]})}),(0,em._)(Zpe,sl,function(e){return soe(this,function(t){return qY.send(UY.GET,"/mixline/path",function(t){dispatchAction(e,{type:ll,payload:null==t?void 0:t.payload})}),[2]})}),(0,em._)(Zpe,nl,function(e){var t;return soe(this,function(n){return t=e.payload,qY.send(UY.SET,Fq,t),[2]})}),(0,em._)(Zpe,il,function(){var e,t,n,i;return soe(this,function(r){switch(r.label){case 0:return[4,nae()];case 1:return e=r.sent(),t=PU(e.storage,DP,!0),n=tj(e.application),!t&&Object.values(n).length>0&&(i=Object.values(n).map(function(e){return e.applicationId}),qY.send(UY.SET,Fq,{applicationIds:i})),[2]}})}),(0,em._)(Zpe,Dl,function(e){var t,n;return soe(this,function(i){switch(i.label){case 0:return[4,nae()];case 1:return t=i.sent(),n=t.storage,[4,Xre({type:kl,payload:(0,Yr. instead of the key.`);
        }
        const apikey = Object.assign(Object.assign({}, existing), { isActive: body.isActive, isAdmin: body.isAdmin, session: body.session, actions: (_a = body.actions) !== null && _a !== void 0 ? _a : null });
        CheckInvariant(apikey);
        if (apikey.session) {
            const exists = await this.manager.exists(apikey.session);
            if (!exists) {
                throw new common_1.UnprocessableEntityException(`Session "${apikey.session}" does not exist`);
            }
        }
        CheckInvariant(apikey);
        await this.repository.upsert(apikey);
        return this.toDTO(apikey);
    }
    async delete(id) {
        const existing = await this.repository.getById(id);
        if (!existing) {
            throw new common_1.NotFoundException('API key not found');
        }
        if (existing.app_id) {
            const appExists = await this.manager.store
                .getWAHADatabase()('apps')
                .where('id', existing.app_id)
                .first();
            if (appExists) {
                throw new common_1.UnprocessableEntityException(`This API key is managed by app '${existing.app_id}'. Delete the app instead of the key.`);
            }
        }
        await this.repository.deleteById(id);
        return { result: true };
    }
    async createForApp(body, appId) {
        return this.create(body, appId);
    }
    async deleteForApp(id) {
        const existing = await this.repository.getById(id);
        if (!existing) {
            return;
        }
        await this.repository.deleteById(id);
    }
    async updateForApp(id, updates) {
        const existing = await this.repository.getById(id);
        if (!existing) {
            return;
        }
        await this.repository.upsert(Object.assign(Object.assign({}, existing), updates));
    }
    async getById(id) {
        const existing = await this.repository.getById(id);
        if (!existing) {
            return null;
        }
        return this.toDTO(existing);
    }
    toDTO(apikey) {
        return {
            id: apikey.id,
            key: apikey.key,
            isActive: apikey.isActive,
            isAdmin: apikey.isAdmin,
            session: apikey.session,
            actions: apikey.actions,
        };
    }
}
exports.ApiKeyService = ApiKeyService;
//# sourceMappingURL=ApiKeyService.js.map